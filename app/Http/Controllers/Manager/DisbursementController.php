<?php

namespace App\Http\Controllers\Manager;

use App\Http\Controllers\Controller;
use App\Models\Disbursement;
use App\Models\DisbursementItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DisbursementController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //

        $user = Auth::user();
        if($user->roles()->first()->name == 'manager'){

            $query = Disbursement::with('warehouse', 'employee')->withCount('disbursementItems')->where('warehouse_id', $user->warehouse->id);
            if ($request->has('search')) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                    ->orWhere('quantity', 'like', "%{$search}%")
                    ->orWhere('status', 'like', "%{$search}%")
                    ->orWhere('notes', 'like', "%{$search}%")
                    ->orWhere('employee_id', 'like', "%{$search}%")
                    ->orWhere('organization_id', 'like', "%{$search}%")
                    ->orWhere('warehouse_id', 'like', "%{$search}%");

                });
            }

            $perPage = $request->input('per_page', 8);
            $disbursementVouchers = $query->paginate($perPage);


            return response()->json([
                'vouchers' => $disbursementVouchers,
                'meta' => [
                    'current_page' => $disbursementVouchers->currentPage(),
                    'last_page' => $disbursementVouchers->lastPage(),
                    'per_page' => $disbursementVouchers->perPage(),
                    'total' => $disbursementVouchers->total(),
                ],
                'links' => [
                    'prev' => $disbursementVouchers->previousPageUrl(),
                    'next' => $disbursementVouchers->nextPageUrl(),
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
        $request->validate([
            'name' => ['required'],
            // 'status' => ['required'],
            'notes' => ['nullable'],
            'employee_id' => ['required'],
            'organization_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);

         $disbursementVoucher = Disbursement::create([
            'name' => $request->name,
            'notes' => $request->notes,
            // 'status' => $request->status,
            'employee_id' => $request->employee_id,
            'organization_id' => $request->organization_id,
            'warehouse_id' => $request->warehouse_id,
        ]);

        return response()->json([
            'message' => 'The disbursement voucher has been added successfully. Please add the voucher items.',
            'id' => $disbursementVoucher->id
        ]);

    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //

        $disbursementVoucher = Disbursement::findOrFail($id);

        $items = DisbursementItem::with('item.category')->where('disbursement_id', $disbursementVoucher->id)->get();
        return response()->json([
            'detailsVoucher' => $disbursementVoucher,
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
            'name' => ['required'],
            // 'status' => ['required'],
            'notes' => ['nullable'],
            'employee_id' => ['required'],
            'organization_id' => ['required'],
            'warehouse_id' => ['required'],
        ]);


        $disbursementVoucher = Disbursement::findOrFail($id);

         $disbursementVoucher->update([
            'name' => $request->name,
            'notes' => $request->notes,
            // 'status' => $request->status,
            'employee_id' => $request->employee_id,
            'organization_id' => $request->organization_id,
            'warehouse_id' => $request->warehouse_id,
        ]);

        return response()->json([
            'message' => 'The disbursement voucher has been successfully modified. Please add the voucher items',
            'id' => $disbursementVoucher->id
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //

        $disbursementVoucher = Disbursement::findOrFail($id);
        $disbursementVoucher->delete();

        return response()->json([
            'message' => 'The disbursement voucher was successfully deleted',
        ]);

    }
}
