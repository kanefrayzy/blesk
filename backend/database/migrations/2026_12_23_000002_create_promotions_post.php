<?php

use App\Models\Post;
use Database\Seeders\PostSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Storage;

return new class extends Migration
{
    /** Новость об акциях. Сеялка на сервере не запускается, поэтому заводим её здесь. */
    public function up(): void
    {
        if (app()->runningUnitTests() || Post::query()->where('slug', 'skidki-i-akcii')->exists()) {
            return;
        }

        $material = collect((new PostSeeder)->materials())->firstWhere('slug', 'skidki-i-akcii');
        $cover = 'posts/'.$material['cover'];
        Storage::disk('public')->put($cover, (string) file_get_contents(database_path('seeders/covers/'.$material['cover'])), 'public');
        unset($material['cover']);

        Post::query()->create($material + ['cover_path' => $cover]);
    }

    public function down(): void
    {
        //
    }
};
