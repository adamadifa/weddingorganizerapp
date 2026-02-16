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
        Schema::create('weddings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tenant_id')->constrained('tenants')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete(); // Bride/Groom
            $table->string('partner_1_name');
            $table->string('partner_2_name');
            $table->date('wedding_date');
            $table->string('theme')->nullable();
            $table->string('location')->nullable();
            $table->decimal('budget_total', 15, 2)->default(0);
            $table->enum('status', ['planning', 'booking', 'final', 'completed'])->default('planning');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('weddings');
    }
};
