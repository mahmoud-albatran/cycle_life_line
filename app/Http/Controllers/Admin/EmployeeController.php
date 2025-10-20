<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $query = Employee::with('warehouse');

        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('identity', 'like', "%{$search}%")
                  ->orWhere('name', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('warehouse_id', 'like', "%{$search}%");
            });
        }

        $perPage = $request->input('per_page', 8);
        $employees = $query->paginate($perPage);


        return response()->json([
            'employees' => $employees,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //

         $request->validate([
            'identity' => ['required'],
            'name' => ['required'],
            'phone' => ['required'],
            'email' => ['required'],
            'password' => ['required'],
            'warehouse_id' => ['required'],
        ]);

        Employee::create([
            'identity' => $request->identity,
            'name' => $request->name,
            'phone' => $request->phone,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'warehouse_id' => $request->warehouse_id
        ]);


        return response()->json([
            'message' => 'The employee has been added successfully'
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
            'identity' => ['required'],
            'name' => ['required'],
            'phone' => ['required'],
            'email' => ['required'],
            'password' => ['required'],
            'warehouse_id' => ['required'],
        ]);

        $emploee = Employee::findOrFail($id);
        $emploee->update([
            'identity' => $request->identity,
            'name' => $request->name,
            'phone' => $request->phone,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'warehouse_id' => $request->warehouse_id
        ]);


        return response()->json([
            'message' => 'The employee has been successfully modified'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
        $emploee = Employee::findOrFail($id);
        $emploee->delete();

        return response()->json([
            'message' => 'The employee was successfully deleted'
        ]);

    }



    public function AllWarehouse(){

        // return true;
        $warehouses = Warehouse::all();

        return response()->json([
            'warehouses' => $warehouses
        ]);
    }
}
