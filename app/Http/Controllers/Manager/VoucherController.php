<?php

namespace App\Http\Controllers\Manager;

use App\Http\Controllers\Controller;
use App\Models\AdditionVoucher;
use App\Models\Disbursement;
use App\Models\DisbursementItem;
use App\Models\Voucher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class VoucherController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        // ضايل موضوع الصلاخيات ازا ادمن اظهر الكل اما ازا مدير مخزن فاظهر فقط سندات مخزنة


        $query = Voucher::with('warehouse', 'items');


        // fillter for status Voucher
        if($request->filterStatus == 'NotApproved'){
            $query->where('status', 'NotApproved');
        }elseif($request->filterStatus == 'OnHold'){
            $query->where('status', 'OnHold');

        }else{
            $query->where('status', 'Approvad');
        }


        // fillter for type Voucher

        if($request->fillterType == 'Addition'){
            $query->where('type', 'Addition');
        }elseif($request->fillterType == 'Disbursement'){
            $query->where('type', 'Disbursement');

        }





        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('Voucher_number', 'like', "%{$search}%")
                  ->orWhere('quantity', 'like', "%{$search}%")
                  ->orWhere('truck_number', 'like', "%{$search}%")
                  ->orWhere('recipient_id', 'like', "%{$search}%")
                  ->orWhere('recipient_name', 'like', "%{$search}%")
                  ->orWhere('recipient_mobile', 'like', "%{$search}%")
                  ->orWhere('organization_id', 'like', "%{$search}%")
                  ->orWhere('warehouse_id', 'like', "%{$search}%");
            });
        }



        $perPage = $request->input('per_page', 8);
        $vouchers = $query->paginate($perPage);


        return response()->json([
            'vouchers' => $vouchers,
            'meta' => [
                'current_page' => $vouchers->currentPage(),
                'last_page' => $vouchers->lastPage(),
                'per_page' => $vouchers->perPage(),
                'total' => $vouchers->total(),
            ],
            'links' => [
                'prev' => $vouchers->previousPageUrl(),
                'next' => $vouchers->nextPageUrl(),
            ],
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
         $request->validate([
            'Voucher_number' => ['required'],
            // 'quantity' => ['required'],
            'truck_number' => ['nullable'],
            'recipient_id' => ['required'],
            'recipient_name' => ['required'],
            'recipient_mobile' => ['required'],
            'organization_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);

        $voucher = Voucher::create([
            'Voucher_number' => $request->Voucher_number,
            'truck_number' => $request->truck_number,
            'recipient_id' => $request->recipient_id,
            'recipient_name' => $request->recipient_name,
            'recipient_mobile' => $request->recipient_mobile,
            'type' => $request->type,
            'status' => $request->status,
            'organization_id' => $request->organization_id,
            'warehouse_id' => $request->warehouse_id,
        ]);

        return response()->json([
            'message' => 'تم اضافة السند بنجاح الرجاء اضافة اصماف السند',
            'id' => $voucher->id
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //

         $voucher = Voucher::findOrFail($id);

        $items = $voucher->items;
        return response()->json([
            'detailsVoucher' => $voucher,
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
            'Voucher_number' => ['required'],
            // 'quantity' => ['required'],
            'truck_number' => ['nullable'],
            'recipient_id' => ['required'],
            'recipient_name' => ['required'],
            'recipient_mobile' => ['required'],
            'organization_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);

        $voucher = Voucher::findOrFail($id);
        $voucher->update([
            'Voucher_number' => $request->Voucher_number,
            'truck_number' => $request->truck_number,
            'recipient_id' => $request->recipient_id,
            'recipient_name' => $request->recipient_name,
            'recipient_mobile' => $request->recipient_mobile,
            'type' => $request->type,
            'status' => $request->status,
            'organization_id' => $request->organization_id,
            'warehouse_id' => $request->warehouse_id,
        ]);

        return response()->json([
            'message' => 'تم تعديل السند بنجاح الرجاء اضافة اصناف السند',
            'id' => $voucher->id
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
         $voucher = Voucher::findOrFail($id);

        $voucher->delete();

        return response()->json([
            'message' => 'تم حذف السند بنجاح',
        ]);
    }



    public function report(Request $request){

        // dd($request->all());


         $user = Auth::user();
        if($user->roles()->first()->name == 'manager'){

            $query = AdditionVoucher::with('warehouse', 'items.category', 'employee')->withCount('items')->where('warehouse_id', $user->Warehouse->id);


            $total_input = 0;

            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query->whereBetween('created_at', [$start_at,$end_at]);
                // dd($query);



                $AdditionVoucher = $query->get();

                foreach($AdditionVoucher as $voucher){
                    if($voucher->quantity != null){
                        $total_input += $voucher->quantity;
                    }
                }




            }

            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('addition_number', 'like', "%{$search}%")
                    ->orWhere('quantity', 'like', "%{$search}%")
                    ->orWhere('truck_number', 'like', "%{$search}%")
                    ->orWhere('employee_id', 'like', "%{$search}%")
                    ->orWhere('organization_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");
                });
            }

            $vouchers = $query->get();

            return response()->json([
                'vouchers' => $vouchers,
                'total_input' => $total_input,
            ]);


        }else{

            $request->validate([
                'fillterWarehouse' => ['required'],
            ]);

            $query = AdditionVoucher::with('warehouse', 'items.category', 'employee')->withCount('items');


            $total_input = 0;

            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query->whereBetween('created_at', [$start_at,$end_at]);
                // dd($query);



                $AdditionVoucher = $query->get();

                foreach($AdditionVoucher as $voucher){
                    if($voucher->quantity != null){
                        $total_input += $voucher->quantity;
                    }
                }




            }


            // // fillter for organizatin and warehouse

            if($request->filterOrganization){
                $query->where('organization_id', $request->filterOrganization['id']);
                // dd($request->filterOrganization);
            }
            if($request->fillterWarehouse){
                $query->where('warehouse_id', $request->fillterWarehouse['id']);
                    // dd($request->fillterWarehouse['id']);

            }

            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('addition_number', 'like', "%{$search}%")
                    ->orWhere('quantity', 'like', "%{$search}%")
                    ->orWhere('truck_number', 'like', "%{$search}%")
                    ->orWhere('employee_id', 'like', "%{$search}%")
                    ->orWhere('organization_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");
                });
            }







            $vouchers = $query->get();



            return response()->json([
                'vouchers' => $vouchers,
                'total_input' => $total_input,
            ]);





        }


    }


    public function DisbursementReport(Request $request){

        // dd($request->all());
        // return true;

        $user = Auth::user();
        if($user->roles()->first()->name == 'manager'){

            $query = Disbursement::with('warehouse', 'disbursementItems.item.category', 'employee')->withCount('disbursementItems')->where('warehouse_id', $user->Warehouse->id);


            $total_output = 0;

            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query->whereBetween('created_at', [$start_at,$end_at]);
                // dd($query);



                $DisbursementVoucher = $query->get();

                foreach($DisbursementVoucher as $voucher){
                    if($voucher->quantity != null){
                        $total_output += $voucher->quantity;
                    }
                }

            }



            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    // $q->where('addition_number', 'like', "%{$search}%")
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('quantity', 'like', "%{$search}%")
                    ->orWhere('notes', 'like', "%{$search}%")
                    ->orWhere('employee_id', 'like', "%{$search}%")
                    ->orWhere('organization_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");
                });
            }

            $vouchers = $query->get();

            $query2 = DisbursementItem::with('item.category', 'disbursement.employee');



            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query2->whereBetween('created_at', [$start_at,$end_at]);
            }


            $DisbursementItem = $query2->get();


            return response()->json([
                'vouchers' => $vouchers,
                'total_output' => $total_output,
                'DisbursementItem' => $DisbursementItem,
            ]);


        }else{

            $request->validate([
                'fillterWarehouse' => ['required'],
            ]);

            $query = Disbursement::with('warehouse', 'disbursementItems.item.category', 'employee')->withCount('disbursementItems');


            $total_output = 0;

            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query->whereBetween('created_at', [$start_at,$end_at]);
                // dd($query);



                $AdditionVoucher = $query->get();
                // $DisbursementVoucher = $query->where('type', 'Disbursement')->get();

                foreach($AdditionVoucher as $voucher){
                    if($voucher->quantity != null){
                        $total_output += $voucher->quantity;
                    }
                }




            }


            // // fillter for organizatin and warehouse

            if($request->filterOrganization){
                // dd($request->filterOrganization);
                $query->where('organization_id', $request->filterOrganization['id']);
            }
            if($request->fillterWarehouse){
                $query->where('warehouse_id', $request->fillterWarehouse['id']);
            }

            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('addition_number', 'like', "%{$search}%")
                    ->orWhere('quantity', 'like', "%{$search}%")
                    ->orWhere('truck_number', 'like', "%{$search}%")
                    ->orWhere('employee_id', 'like', "%{$search}%")
                    ->orWhere('organization_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");
                });
            }








            $vouchers = $query->get();




            // $query2 = DisbursementItem::with('item.category', 'disbursement.employee');
            // $query2 = DisbursementItem::with([
            // 'item.category',
            // ])->whereRaw('disbursement_id IN (
            //     SELECT id FROM disbursements WHERE warehouse_id = ?
            // )', [$request->fillterWarehouse]);
            // $query2 = Disbursement::where('warehouse_id', $request->fillterWarehouse)->disbursementItems;


            // $query2 = DB::table('disbursement_items')
            // ->whereIn('disbursement_id', function($query) {
            //     $query->select('id')
            //         ->from('disbursements')
            //         ->where('warehouse_id', 1);
            // });

            $query2 = DisbursementItem::with([
                'item.category',
                'disbursement.employee'
            ])->whereHas('disbursement', function($query) use ($request) {
                $query->where('warehouse_id', $request->fillterWarehouse);
            });


            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query2->whereBetween('created_at', [$start_at,$end_at]);
            }


            $DisbursementItem = $query2->get();



            return response()->json([
                'vouchers' => $vouchers,
                'total_output' => $total_output,
                'DisbursementItem' => $DisbursementItem,
            ]);





        }


    }
}
