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
        Schema::create('vendors', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tenant_id')->constrained('tenants')->cascadeOnDelete();
            $table->string('name');
            $table->enum('category', ['Catering', 'Decoration', 'Makeup', 'Photography', 'Videography', 'Music', 'Venue', 'Attire', 'Other']);
            $table->decimal('default_price', 15, 2)->nullable();
            $table->text('details')->nullable(); // Description, packages included
            $table->string('contact_phone')->nullable();
            $table->string('contact_email')->nullable();
            $table->string('website')->nullable();
            $table->json('portfolio_urls')->nullable();
            $table->unsignedTinyInteger('rating_internal')->default(0); // 1-5 stars rating by WO
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vendors');
    }
};
