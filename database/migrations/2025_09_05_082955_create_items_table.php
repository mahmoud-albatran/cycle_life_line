<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->enum('type', ['composite', 'simple'])->default('simple');
            $table->json('components')->nullable();
            $table->float('weight');
            $table->string('unit');
            $table->date('exp_date');
            // $table->string('item_number');
            $table->float('input_quantity');
            $table->float('output_quantity')->nullable();
            $table->float('result')->nullable();
            $table->foreignId('category_id')->constrained('categories', 'id')->restrictOnDelete();
            $table->foreignId('addition_voucher_id')->constrained('addition_vouchers', 'id')->restrictOnDelete();
            $table->foreignId('warehouse_id')->constrained('warehouses', 'id')->restrictOnDelete();
            $table->foreignId('organization_id')->constrained('organizations', 'id')->restrictOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('items');
    }


};
