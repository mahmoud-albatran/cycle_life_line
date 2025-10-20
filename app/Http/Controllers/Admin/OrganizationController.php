<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdditionVoucher;
use App\Models\Category;
use App\Models\Disbursement;
use App\Models\Item;
use App\Models\Organization;
use App\Models\User;
use App\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OrganizationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $query = Organization::with('Observer');

        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('whats_number', 'like', "%{$search}%");
            });
        }

        $perPage = $request->input('per_page', 8);
        $organizations = $query->paginate($perPage);


        return response()->json([
            'organizations' => $organizations,
            // 'meta' => [
            //     'current_page' => $organizations->currentPage(),
            //     'last_page' => $organizations->lastPage(),
            //     'per_page' => $organizations->perPage(),
            //     'total' => $organizations->total(),
            // ],
            // 'links' => [
            //     'prev' => $organizations->previousPageUrl(),
            //     'next' => $organizations->nextPageUrl(),
            // ],
        ]);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //

        $request->validate([
            'name' => ['required'],
            'email' => ['required'],
            'whats_number' => ['required'],
            'user_id' => ['required'],
        ]);

        $organization = Organization::create($request->all());

        return response()->json([
            'message' => 'The organization has been added successfully',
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
            'email' => ['required'],
            'whats_number' => ['required'],
            'user_id' => ['required'],
        ]);

        $organization = Organization::findOrFail($id);

        $organization->update($request->all());

        return response()->json([
            'message' => 'The organization has been successfully modified',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //

        $organization = Organization::findOrFail($id);

        $organization->delete();


        return response()->json([
            'message' => 'The organization was successfully deleted',
        ]);
    }


    public function observer(){
        $observer = User::all();

        return response()->json([
            'observer' => $observer
        ]);
    }









    public function Allstatistics(){

        $user = Auth::user();
        $organizations = null;
        $warehouses = null;
        $employees = null;
        if($user->roles()->first()->name == 'manager'){

           $additions = $user->Warehouse->additionvouchers->count();
           $disbursements = $user->Warehouse->disbursementvouchers->count();
           $items = $user->Warehouse->items->count();
           $employees = $user->Warehouse->employees->count();

        }elseif($user->roles()->first()->name == 'Observer'){

            $additions = $user->Organization->additionvouchers->count();
            $disbursements = $user->Organization->disbursementvouchers->count();
            $items = $user->Organization->items->count();
            $employees = $user->Organization->items->count();

        }else{
            $additions = AdditionVoucher::count();
            $disbursements = Disbursement::count();
            $items = Item::count();
            $organizations = Organization::count();
            $warehouses = Warehouse::count();
        }



        return response()->json([
            'organizations' => $organizations,
            'warehouses' => Warehouse::count(),
            'additions' => $additions,
            'disbursements' => $disbursements,
            'categories' => Category::count(),
            'items' => $items,
            'employees' => $employees,
        ]);
    }
}
