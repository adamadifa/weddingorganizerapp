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
        Schema::table('weddings', function (Blueprint $table) {
            $table->foreignId('package_id')->nullable()->constrained('wedding_packages')->nullOnDelete();
            $table->integer('guest_count')->nullable();
            $table->string('bride_phone')->nullable();
            $table->string('groom_phone')->nullable();
            $table->string('bride_email')->nullable();
            $table->string('groom_email')->nullable();
            // Optional: Rename partner columns if safe
            // $table->renameColumn('partner_1_name', 'bride_name');
            // $table->renameColumn('partner_2_name', 'groom_name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('weddings', function (Blueprint $table) {
            //
            $table->dropForeign(['package_id']);
            $table->dropColumn(['package_id', 'guest_count', 'bride_phone', 'groom_phone', 'bride_email', 'groom_email']);
        });
    }
};
