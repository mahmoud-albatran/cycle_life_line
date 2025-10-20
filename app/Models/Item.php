<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    //

    protected $fillable = [
        'name', 'type', 'components', 'weight', 'unit', 'exp_date', 'input_quantity', 'output_quantity', 'result', 'category_id', 'addition_voucher_id', 'warehouse_id', 'organization_id'
    ];

        protected function casts(): array
    {
        return [
            'components' => 'array',
        ];
    }



    public function Additionvoucher(){
        return $this->belongsTo(AdditionVoucher::class, 'addition_voucher_id', 'id');
    }

    public function warehouse(){
        return $this->belongsTo(Warehouse::class, 'warehouse_id', 'id');
    }

    public function organization(){
        return $this->belongsTo(Organization::class, 'organization_id', 'id');
    }



    public function disbursments()
    {
        return $this->belongsToMany(
            Disbursement::class,
            'disbursement_items',
            'item_id',
            'disbursement_id',
            'id',
            'id'
        )->withPivot(['quantity']);
    }

    public function disbursementItems(){
        return $this->hasMany(DisbursementItem::class, 'item_id', 'id');
    }


    public function category(){
        return $this->belongsTo(Category::class, 'category_id', 'id');
    }





}
