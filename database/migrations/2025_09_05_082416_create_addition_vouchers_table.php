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
        Schema::create('addition_vouchers', function (Blueprint $table) {
            $table->id();
            $table->string('addition_number')->unique();
            $table->float('quantity')->nullable();
            $table->string('truck_number');
            $table->enum('status', ['Approvad', 'NotApproved', 'OnHold'])->default('Approvad');
            $table->foreignId('employee_id')->constrained('employees', 'id')->restrictOnDelete();
            $table->foreignId('organization_id')->constrained('organizations', 'id')->restrictOnDelete();
            $table->foreignId('warehouse_id')->constrained('warehouses', 'id')->restrictOnDelete();
            $table->timestamps();
            // $table->string('recipient_id');
            // $table->string('recipient_name');
            // $table->string('recipient_mobile');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('addition_vouchers');
    }
};
