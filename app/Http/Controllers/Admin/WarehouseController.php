<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Organization;
use App\Models\User;
use App\Models\Warehouse;
use Illuminate\Http\Request;

class WarehouseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        // dd($request->all());
         $query = Warehouse::with('manager', 'organization');

        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%")
                  ->orWhere('size', 'like', "%{$search}%")
                  ->orWhere('status', 'like', "%{$search}%");
            });
        }

        $perPage = $request->input('per_page', 8);
        $warehouses = $query->paginate($perPage);


        return response()->json([
            'warehouses' => $warehouses,
            'meta' => [
                'current_page' => $warehouses->currentPage(),
                'last_page' => $warehouses->lastPage(),
                'per_page' => $warehouses->perPage(),
                'total' => $warehouses->total(),
            ],
            'links' => [
                'prev' => $warehouses->previousPageUrl(),
                'next' => $warehouses->nextPageUrl(),
            ],
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        // dd($request->all());
        $request->validate([
            'name' => ['required'],
            'point' => ['required'],
            'location' => ['required'],
            'size' => ['required'],
            'status' => ['required'],
            'organization_id' => ['required'],
            'user_id' => ['required'],
        ]);

        $warehouse = Warehouse::create($request->all());

        return response()->json([
            'message' => 'The warehouse has been added successfully',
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
        // dd($request->all());
        $request->validate([
            'name' => ['required'],
            'point' => ['required'],
            'location' => ['required'],
            'size' => ['required'],
            'status' => ['required'],
            'organization_id' => ['required'],
            'user_id' => ['required'],
        ]);


        $warehouse = Warehouse::findOrFail($id);

        $warehouse->update($request->all());

        return response()->json([
            'message' => 'The warehouse has been successfully modified',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
        $warehouse = Warehouse::findOrFail($id);

        $warehouse->delete();


        return response()->json([
            'message' => 'The warehouse was successfully deleted',
        ]);
    }




    public function manager(){
        $managers = User::all();

        return response()->json([
            'managers' => $managers
        ]);
    }

    public function organization(){
        $organizations = Organization::select('id', 'name')->get();

        return response()->json([
            'organizations' => $organizations
        ]);
    }
}





