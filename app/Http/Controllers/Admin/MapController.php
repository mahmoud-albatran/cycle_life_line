<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\MapResouces;
use App\Models\Warehouse;
use Illuminate\Http\Request;

class MapController extends Controller
{
    //

     public function mapWarehouse(){
        // $warehouses = Warehouse::all();
        $warehouses = MapResouces::collection(Warehouse::get());
         return response()->json([

            'warehouses' => $warehouses

        ]);
    }
}
