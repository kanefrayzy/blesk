<?php

use App\Models\Promotion;
use App\Support\ContentImage;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Storage;

return new class extends Migration
{
    /** Предметные кадры вместо фото цеха. Фото, заменённое в панели, не трогаем. */
    public function up(): void
    {
        if (app()->runningUnitTests()) {
            return;
        }

        $seeded = [
            'uchastnikam-svo' => 'akcii-svo.jpg',
            'socialnaya-skidka' => 'akcii-socialnaya.jpg',
            'den-rozhdeniya' => 'akcii-den-rozhdeniya.jpg',
            'vse-uslugi' => 'akcii-vse-uslugi.jpg',
            'kurtki' => 'akcii-kurtki.jpg',
        ];
        $disk = Storage::disk('public');

        foreach ($seeded as $slug => $old) {
            $promotion = Promotion::query()->where('slug', $slug)->first();
            $source = dirname(base_path())."/public/photo/promo-$slug.jpg";
            if ($promotion === null || $promotion->photo !== ContentImage::DIRECTORY."/$old" || ! is_file($source)) {
                continue;
            }

            $target = ContentImage::DIRECTORY."/promo-$slug.jpg";
            $disk->put($target, (string) file_get_contents($source), 'public');

            $promotion->update([
                'photo' => $target,
                'focus' => $promotion->focus === 'center 60%' ? 'center 50%' : $promotion->focus,
            ]);
        }
    }

    public function down(): void
    {
        //
    }
};
