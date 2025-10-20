<?php

namespace App\Http\Controllers\Manager;

use App\Http\Controllers\Controller;
use App\Models\AdditionVoucher;
use App\Models\Category;
use App\Models\Employee;
use App\Models\Organization;
use App\Models\Voucher;
use App\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdditionVoucherController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $user = Auth::user();
        if($user->roles()->first()->name == 'manager'){
            $query = AdditionVoucher::with('warehouse', 'employee')->withCount('items')->where('warehouse_id', $user->Warehouse->id);

            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('addition_number', 'like', "%{$search}%")
                    ->orWhere('quantity', 'like', "%{$search}%")
                    ->orWhere('truck_number', 'like', "%{$search}%")
                    ->orWhere('organization_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");
                    //   ->orWhere('recipient_id', 'like', "%{$search}%")
                    //   ->orWhere('recipient_name', 'like', "%{$search}%")
                    //   ->orWhere('recipient_mobile', 'like', "%{$search}%")
                });
            }

            $perPage = $request->input('per_page', 8);
            $additionVouchers = $query->paginate($perPage);


            return response()->json([
                'vouchers' => $additionVouchers,
                'meta' => [
                    'current_page' => $additionVouchers->currentPage(),
                    'last_page' => $additionVouchers->lastPage(),
                    'per_page' => $additionVouchers->perPage(),
                    'total' => $additionVouchers->total(),
                ],
                'links' => [
                    'prev' => $additionVouchers->previousPageUrl(),
                    'next' => $additionVouchers->nextPageUrl(),
                ],
            ]);
        }else{

            return response()->json([
                'message' => 'You do not have permission for this document'
           ], 400);

        }







    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        // dd($request->all());
        $request->validate([
            'addition_number' => ['required'],
            // 'Quantity' => ['required'],
            // 'truck_number' => ['required'],
            // 'recipient_id' => ['required'],
            // 'recipient_name' => ['required'],
            // 'recipient_mobile' => ['required'],
            // 'status' => ['required'],
            'employee_id' => ['required'],
            'organization_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);

        $additionVoucher = AdditionVoucher::create([
            'addition_number' => $request->addition_number,
            'truck_number' => $request->truck_number,
            // 'recipient_id' => $request->recipient_id,
            // 'recipient_name' => $request->recipient_name,
            // 'recipient_mobile' => $request->recipient_mobile,
            // 'status' => $request->status,
            'employee_id' => $request->employee_id,
            'organization_id' => $request->organization_id,
            'warehouse_id' => $request->warehouse_id,
        ]);

        return response()->json([
            'message' => 'The voucher has been added successfully. Please add the voucher items.',
            'id' => $additionVoucher->id
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
        $additionVoucher = AdditionVoucher::findOrFail($id);

        $items = $additionVoucher->items->load('category');
        return response()->json([
            'detailsVoucher' => $additionVoucher,
            'items' => $items
        ]);


    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //

        $request->validate([
            'addition_number' => ['required'],
            // 'Quantity' => ['required'],
            // 'truck_number' => ['required'],
            // 'recipient_id' => ['required'],
            // 'recipient_name' => ['required'],
            // 'recipient_mobile' => ['required'],
            // 'status' => ['required'],
            'employee_id' => ['required'],
            'organization_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);

        $additionVoucher = AdditionVoucher::findOrFail($id);
        $additionVoucher->update([
            'addition_number' => $request->addition_number,
            'truck_number' => $request->truck_number,
            // 'recipient_id' => $request->recipient_id,
            // 'recipient_name' => $request->recipient_name,
            // 'recipient_mobile' => $request->recipient_mobile,
            // 'status' => $request->status,
            'employee_id' => $request->employee_id,
            'organization_id' => $request->organization_id,
            'warehouse_id' => $request->warehouse_id,
        ]);

        return response()->json([
            'message' => 'The voucher has been successfully modified. Please add the voucher items.',
            'id' => $additionVoucher->id
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //

        $additionVoucher = AdditionVoucher::findOrFail($id);


        $additionVoucher->delete();

        return response()->json([
            'message' => 'The voucher was successfully deleted',
        ]);


    }









    //






    // for voucher pages and report pages
    public function warehouse(){

        $user = Auth::user();
        $warehouse = [];
        $organization = [];
        // dd($user->roles()->first()->name);
        if($user->roles()->first()->name == 'manager'){
           $warehouse = $user->Warehouse;
           $organization = $warehouse->organization;
        }elseif($user->roles()->first()->name == 'Observer'){
           $warehouse = $user->Organization->warehouses()->get();
           $organization = $user->Organization;
        }else{
            $warehouse = Warehouse::get();
            $organization = Organization::get();
        }

        return response()->json([
            'warehouse' => $warehouse,
            'organization' => $organization,
        ]);
    }

    public function employee(){

         $user = Auth::user();
        if($user->roles()->first()->name == 'manager'){

           $employees =  $user->Warehouse->employees;

           return response()->json([
               'employees' => $employees,
           ]);

        }



    }





    public function calculate(Request $request){


        // dd($request->all());
        $additionVoucher = AdditionVoucher::findOrFail($request->id);

        $quantity = 0;
        foreach($additionVoucher->items as $item){
            $quantity += $item->input_quantity;
        }


        $additionVoucher->update([
            'quantity' => $quantity
        ]);


        return response()->json([
            'message' => 'The quantity has been updated successfully',
            'Quantity' => $additionVoucher->Quantity
        ]);


    }
}
