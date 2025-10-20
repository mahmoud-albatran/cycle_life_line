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
        // Schema::create('vouchers', function (Blueprint $table) {
        //     $table->id();
        //      $table->string('Voucher_number');
        //     $table->float('quantity')->nullable();
        //     $table->string('truck_number')->nullable();
        //     $table->string('recipient_id');
        //     $table->string('recipient_name');
        //     $table->string('recipient_mobile');
        //     $table->enum('type', ['Addition', 'Disbursement'])->default('Addition');
        //     $table->enum('status', ['Approvad', 'NotApproved', 'OnHold'])->default('OnHold');
        //     $table->foreignId('organization_id')->constrained('organizations', 'id')->cascadeOnDelete();
        //     $table->foreignId('warehouse_id')->constrained('warehouses', 'id')->cascadeOnDelete();
        //     $table->timestamps();
        // });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vouchers');
    }
};
