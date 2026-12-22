<?php

use App\Support\ContentSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** Акции и скидки. Без даты окончания — постоянная; с прошедшей датой сайт её не показывает. */
    public function up(): void
    {
        Schema::create('promotions', function (Blueprint $table): void {
            $table->id();
            $table->string('slug', 80)->unique();
            $table->unsignedSmallInteger('sort')->default(0);
            $table->boolean('is_active')->default(true);
            $table->string('label', 60);
            $table->string('title', 120);
            $table->unsignedTinyInteger('percent');
            $table->string('applies_to', 120);
            $table->text('condition')->nullable();
            $table->date('ends_on')->nullable();
            $table->string('photo')->nullable();
            $table->string('focus', 32)->default('center 45%');
            $table->timestamps();
        });

        if (! app()->runningUnitTests()) {
            (new ContentSeeder)->seedPromotions();
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('promotions');
    }
};
