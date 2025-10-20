<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    //

    protected $fillable = [
        'name', 'item_number'
    ];


    public function items(){
        return $this->hasMany(Item::class, 'category_id', 'id');
    }


}
