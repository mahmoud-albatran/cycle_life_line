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
        Schema::create('disbursements', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // truck_number
            $table->float('quantity')->nullable();
            $table->enum('status', ['Approvad', 'NotApproved', 'OnHold'])->default('Approvad');
            $table->string('notes')->nullable();
            $table->foreignId('employee_id')->constrained('employees', 'id')->cascadeOnDelete();
            $table->foreignId('organization_id')->constrained('organizations', 'id')->cascadeOnDelete();
            $table->foreignId('warehouse_id')->constrained('warehouses', 'id')->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('disbursements');
    }
};
