<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //

        $query = Category::with('items');

        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('item_number', 'like', "%{$search}%");
            });
        }

        $perPage = $request->input('per_page', 8);
        $categories = $query->paginate($perPage);


        return response()->json([
            'categories' => $categories,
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
            'item_number' => ['required']
        ]);

        Category::create($request->all());


        return response()->json([
            'message' => 'The category has been added successfully'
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
            'item_number' => ['required']
        ]);

        $category = Category::findOrFail($id);
        $category->update($request->all());


        return response()->json([
            'message' => 'The category has been successfully modified'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
         $category = Category::findOrFail($id);
         $category->delete();

          return response()->json([
            'message' => 'The category was successfully deleted'
        ]);

    }
}
