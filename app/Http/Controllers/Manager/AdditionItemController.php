<?php

namespace App\Http\Controllers\Manager;

use App\Http\Controllers\Controller;
use App\Models\AdditionVoucher;
use App\Models\Category;
use App\Models\Item;
use App\Models\Voucher;
use App\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdditionItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //

        // $query = Item::with('disbursementItems', 'category');
        $user = Auth::user();
        if($user->roles()->first()->name == 'manager'){

            $query = Item::with('disbursementItems.disbursement.employee', 'category')
            ->where('warehouse_id', $user->Warehouse->id);


            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('type', 'like', "%{$search}%")
                    ->orWhere('components', 'like', "%{$search}%")
                    ->orWhere('weight', 'like', "%{$search}%")
                    ->orWhere('exp_date', 'like', "%{$search}%")
                    ->orWhere('category_id', 'like', "%{$search}%")
                    ->orWhere('input_quantity', 'like', "%{$search}%")
                    ->orWhere('output_quantity', 'like', "%{$search}%")
                    ->orWhere('result', 'like', "%{$search}%")
                    ->orWhere('addition_voucher_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");

                });
            }

            // $total_output = 0;

            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query->whereBetween('created_at', [$start_at,$end_at]);
                // dd($query);



                // $DisbursementVoucher = $query->get();

                // foreach($DisbursementVoucher as $voucher){
                //     if($voucher->quantity != null){
                //         $total_output += $voucher->quantity;
                //     }
                // }

            }
            if($request->categoryType){
                 $query->where('category_id', $request->categoryType['id']);
            }

            $perPage = $request->input('per_page', 4);
            $items = $query->paginate($perPage);


            // $Items = $query->get();
            // Export all users
            // dd((new FastExcel($Items))->export('file.xlsx'));
            // return (new FastExcel($Items->load('warehouse', 'disbursementItems')))->download('file.xlsx', function ($item) {
            //     return [
            //         'name' => $item->name,
            //         'type' => $item->type,
            //         'warehouse' => $item->warehouse->name,
            //         'disbursementItems' => [
            //             'id' => $item->load('disbursementItems')->id
            //         ]
            //         // 'Last Name' => strtoupper($item->lastname),
            //     ];
            // });
            // dd((new FastExcel(Item::all()))->download('file.xlsx'));


        // $spreadsheet = new Spreadsheet();
        // $sheet = $spreadsheet->getActiveSheet();

        // $sheet->setTitle('Sheet 1'); // This is where you set the title
        // $sheet->setCellValue('A1', 'No'); // This is where you set the column header
        // $sheet->setCellValue('B1', 'Name');// This is where you set the column header
        // $row = 2;// Initialize row counter

        // // This is the loop to populate data
        // for ($i=1; $i < 5; $i++) {
        //     $sheet->setCellValue('A' . $row, $i);
        //     $sheet->setCellValue('B' . $row, "People ".$i);
        //     $row++;

        // }
        // $writer = new Xlsx($spreadsheet);
        // $fileName = "Your First Excel Exported From Laravel.xlsx";
        // header("Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        // header("Content-Disposition: attachment;filename=\"$fileName\"");
        // $writer->save("php://output");
        // exit();


            // dd($request->all());
            return response()->json([
                'Items' => $items,
            ]);

        }
        else{
            $request->validate([
                'fillterWarehouse' => ['required'],
            ]);



            $query = Item::with('disbursementItems.disbursement.employee', 'category')->where('warehouse_id', $request->fillterWarehouse['id']);


            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('type', 'like', "%{$search}%")
                    ->orWhere('components', 'like', "%{$search}%")
                    ->orWhere('weight', 'like', "%{$search}%")
                    ->orWhere('exp_date', 'like', "%{$search}%")
                    ->orWhere('category_id', 'like', "%{$search}%")
                    ->orWhere('input_quantity', 'like', "%{$search}%")
                    ->orWhere('output_quantity', 'like', "%{$search}%")
                    ->orWhere('result', 'like', "%{$search}%")
                    ->orWhere('addition_voucher_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");

                });
            }

            // $total_output = 0;

            if($request->value != null){

                $start_at = date($request->value[0]);
                $end_at = date($request->value[1]);
                $query->whereBetween('created_at', [$start_at,$end_at]);
                // dd($query);



                // $DisbursementVoucher = $query->get();

                // foreach($DisbursementVoucher as $voucher){
                //     if($voucher->quantity != null){
                //         $total_output += $voucher->quantity;
                //     }
                // }

            }

            if($request->categoryType){
                 $query->where('category_id', $request->categoryType['id']);
            }

            $perPage = $request->input('per_page', 8);
            $items = $query->paginate($perPage);


            // $Items = $query->get();
            // Export all users
            // (new FastExcel($Items))->export('file.xlsx');
            // dd($request->all());
            return response()->json([
                'Items' => $items,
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
            'name' => ['required'],
            'type' => ['required'],
            'components' => ['required'],
            'weight' => ['required'],
            'unit' => ['required'],
            'exp_date' => ['required'],
            'input_quantity' => ['required'],
            'category_id' => ['required'],
            'addition_voucher_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);


        $voucher = AdditionVoucher::findOrFail($request->addition_voucher_id);

        $organization_id = $voucher->organization_id;
        $Item = Item::create([
            'name' => $request->name,
            'type' => $request->type,
            'components' => $request->components,
            'weight' => $request->weight,
            'unit' => $request->unit,
            'exp_date' => $request->exp_date,
            'input_quantity' => $request->input_quantity,
            'output_quantity' => 0,
            'result' => $request->input_quantity-0,
            'category_id' => $request->category_id,
            'addition_voucher_id' => $request->addition_voucher_id,
            'warehouse_id' => $request->warehouse_id,
            'organization_id' => $organization_id
        ]);



        // $additionVoucher->update([
        //     'Quantity' => $additionVoucher->Quantity+$request->input_quantity
        // ]);

        $quantity = 0;
        foreach($voucher->items as $item){
            $quantity += $item->input_quantity;
        }


        $voucher->update([
            'quantity' => $quantity
        ]);

        return response()->json([
            'message' => 'The item has been added successfully',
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
            'name' => ['required'],
            'type' => ['required'],
            'components' => ['required'],
            'weight' => ['required'],
            'unit' => ['required'],
            'exp_date' => ['required'],
            'input_quantity' => ['required'],
            'category_id' => ['required'],
            'addition_voucher_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);

        $Item = Item::findOrFail($id);
        $voucher = AdditionVoucher::findOrFail($request->addition_voucher_id);
        $organization_id = $voucher->organization_id;
        $Item->update([
            'name' => $request->name,
            'type' => $request->type,
            'components' => $request->components,
            'weight' => $request->weight,
            'unit' => $request->unit,
            'exp_date' => $request->exp_date,
            'input_quantity' => $request->input_quantity,
            'result' => $request->input_quantity-$Item->output_quantity,
            'category_id' => $request->category_id,
            'addition_voucher_id' => $request->addition_voucher_id,
            'warehouse_id' => $request->warehouse_id,
            'organization_id' => $organization_id

        ]);



        $quantity = 0;
        foreach($voucher->items as $item){
            $quantity += $item->input_quantity;
        }


        $voucher->update([
            'quantity' => $quantity
        ]);

        return response()->json([
            'message' => 'The item has been successfully modified',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // يرجى المراجعة
        $Item = Item::findOrFail($id);

        $voucher = $Item->Additionvoucher;

        $Item->delete();


        $quantity = 0;
        foreach($voucher->items as $item){
            $quantity += $item->input_quantity;
        }


        $voucher->update([
            'quantity' => $quantity
        ]);


        return response()->json([
            'message' => 'The item was successfully deleted'
        ]);

    }


    public function AllCategories(){




        return response()->json([
            'categories' => Category::get(),
        ]);
    }
    public function AllWarehouses(){

        $user = Auth::user();
        $warehouses = [];
        if($user->roles()->first()->name == 'Observer'){

           $warehouses = $user->Organization->warehouses()->get();
        }else{
            $warehouses = Warehouse::get();
        }

        return response()->json([
            'warehouses' => $warehouses,
        ]);
    }


    // public function report(Request $request){

    //     // dd($request->value);

    //     $query = Item::with('disbursementItems.disbursement.employee', 'category');



    //     $total_input = 0;
    //     $total_output = 0;



    //        // fillter for organization Items
    //     if($request->fillterOrganization){
    //         $query->where('organization_id', $request->fillterOrganization);
    //     }


    //     // fillter for category Items
    //     if($request->filterCategory){
    //         $query->where('category_id', $request->filterCategory);
    //     }





    //     // // fillter for type Items

    //     // if($request->fillterType == 'Addition'){
    //     //     $query->where('result', '<>', 0);

    //     // }elseif($request->fillterType == 'Disbursement'){
    //     //     $query->where('type', 'Disbursement');
    //     // }








    //     // if ($request->has('search')) {
    //     //     $search = $request->input('search');
    //     //     $query->where(function ($q) use ($search) {
    //     //         $q->where('Voucher_number', 'like', "%{$search}%")
    //     //           ->orWhere('quantity', 'like', "%{$search}%")
    //     //           ->orWhere('truck_number', 'like', "%{$search}%")
    //     //           ->orWhere('recipient_id', 'like', "%{$search}%")
    //     //           ->orWhere('recipient_name', 'like', "%{$search}%")
    //     //           ->orWhere('recipient_mobile', 'like', "%{$search}%")
    //     //           ->orWhere('organization_id', 'like', "%{$search}%")
    //     //           ->orWhere('warehouse_id', 'like', "%{$search}%");
    //     //     });
    //     // }





    //     // if($request->value != null){

    //     //     $start_at = date($request->value[0]);
    //     //     $end_at = date($request->value[1]);
    //     //     $query->whereBetween('created_at', [$start_at,$end_at]);
    //     //     // dd($query);



    //     //     $AdditionVoucher = $query->where('type', 'Addition')->get();
    //     //     $DisbursementVoucher = $query->where('type', 'Disbursement')->get();

    //     //     foreach($AdditionVoucher as $voucher){
    //     //         if($voucher->quantity != null){
    //     //             $total_input += $voucher->quantity;
    //     //         }
    //     //     }

    //     //     foreach($DisbursementVoucher as $voucher){
    //     //         if($voucher->quantity != null){
    //     //             $total_output += $voucher->quantity;
    //     //         }
    //     //     }


    //     // }



    //     $items = $query->get();



    //     return response()->json([
    //         'items' => $items,
    //         // 'total_input' => $total_input,
    //         // 'total_output' => $total_output
    //     ]);

    // }




}
