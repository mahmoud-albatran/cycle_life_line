<?php

namespace App\Http\Controllers\Manager;

use App\Http\Controllers\Controller;
use App\Models\Disbursement;
use App\Models\DisbursementItem;
use App\Models\Item;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DisbursementItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        // dd($request->all());
        // لسه بدي اعمل كمان شرط انو اصناف المخزن الي بشتغل فيه
         $user = Auth::user();
        if($user->roles()->first()->name == 'manager'){

            $query = Item::with('category', 'Additionvoucher')->where('result', '<>', 0)->where('warehouse_id', $user->warehouse->id);
            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('type', 'like', "%{$search}%")
                    ->orWhere('item_number', 'like', "%{$search}%");
                });
            }

            $Items = $query->get();


            return response()->json([
                'Items' => $Items,
            ]);
        }


    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
         $request->validate([
            'quantity' => ['required'],
            'disbursement_id' => ['required'],
            'item_id' => ['required'],
        ]);

        DisbursementItem::create($request->all());

        // حسبة التصنيف نفسه
        $Items = Item::findOrFail($request->item_id);

        $output_quantity = 0; //for Addition Item
        foreach($Items->disbursementItems as $disburesmentItem){
            $output_quantity += $disburesmentItem->quantity;
        }


        $Items->update([
            'output_quantity' => $output_quantity,
            'result' => $Items->input_quantity-$output_quantity
        ]);


        // حسبة السند الصرف وهو مجموع الكيمية للسندات الصرف

        $voucher = Disbursement::findOrFail($request->disbursement_id);


        $quantityDisbursement = 0; //for Disbursement Quantity
        foreach($voucher->disbursementItems as $item){
            $quantityDisbursement += $item->quantity;
        }


        $voucher->update([
            'quantity' => $quantityDisbursement
        ]);






        return response()->json([
            'message' => 'The item for voucher has been added successfully',
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //

        $request->validate([
            'quantity' => ['required'],
            // 'disbursement_id' => ['required'],
            'item_id' => ['required'],
        ]);

        $disbursementItem = DisbursementItem::where('disbursement_id', $id)->where('item_id', $request->item_id);
        $disbursementItem->update($request->all());

         // حسبة التصنيف نفسه
        $Items = Item::findOrFail($request->item_id);

        $output_quantity = 0;
        foreach($Items->disbursementItems as $disburesmentItem){
            $output_quantity += $disburesmentItem->quantity;
        }


        $Items->update([
            'output_quantity' => $output_quantity,
            'result' => $Items->input_quantity-$output_quantity
        ]);



        // حسبة السند الصرف وهو مجموع الكيمية للسندات الصرف

        $voucher = Disbursement::findOrFail($id);


        $quantityDisbursement = 0; //for Disbursement Quantity
        foreach($voucher->disbursementItems as $item){
            $quantityDisbursement += $item->quantity;
        }


        $voucher->update([
            'quantity' => $quantityDisbursement
        ]);

        return response()->json([
            'message' => 'The item for voucher has been successfully modified',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, string $id)
    {
        // dd($request->all());
        //
        // $disbursementItem = DisbursementItem::FindOrFail($id);

        $disbursementItem = DisbursementItem::where('disbursement_id', $id)->where('item_id', $request->item_id);


        // حسبة التصنيف نفسه
        $Items = $disbursementItem->first()->item; // حسبة التصنيف نفسه
        $voucher = Disbursement::findOrFail($id); // حسبة السند الصرف وهو مجموع الكيمية للسندات الصرف

        // dd($Items);
        $disbursementItem->delete();
        $output_quantity = 0;
        foreach($Items->disbursementItems as $disburesmentItem){
            $output_quantity += $disburesmentItem->quantity;
        }


        $Items->update([
            'output_quantity' => $output_quantity,
            'result' => $Items->input_quantity-$output_quantity
        ]);



         // حسبة السند الصرف وهو مجموع الكيمية للسندات الصرف
        $quantityDisbursement = 0; //for Disbursement Quantity
        foreach($voucher->disbursementItems as $item){
            $quantityDisbursement += $item->quantity;
        }


        $voucher->update([
            'quantity' => $quantityDisbursement
        ]);




    }



}
