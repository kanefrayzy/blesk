<?php

namespace App\Models;

use App\Models\Concerns\HasSortOrder;
use App\Models\Concerns\RevalidatesContent;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class Promotion extends Model
{
    use HasSortOrder;
    use RevalidatesContent;

    public const TIMEZONE = 'Europe/Moscow';

    protected $guarded = ['id'];

    /** Адрес якоря на странице акций: из названия, один раз, при создании. */
    protected static function booted(): void
    {
        static::creating(function (self $promotion): void {
            if (filled($promotion->slug)) {
                return;
            }

            $base = Str::slug($promotion->title, '-', 'ru') ?: 'akciya';
            $slug = $base;
            for ($n = 2; static::query()->where('slug', $slug)->exists(); $n++) {
                $slug = "{$base}-{$n}";
            }
            $promotion->slug = $slug;
        });
    }

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'percent' => 'integer',
            'ends_on' => 'date',
        ];
    }

    /** «До 31.12» значит включительно, по московскому календарю. */
    #[Scope]
    protected function current(Builder $query): void
    {
        $today = Carbon::now(self::TIMEZONE)->toDateString();

        $query->where('is_active', true)
            ->where(fn (Builder $q) => $q->whereNull('ends_on')->orWhereDate('ends_on', '>=', $today));
    }

    public function isExpired(): bool
    {
        return $this->ends_on !== null && $this->ends_on->toDateString() < Carbon::now(self::TIMEZONE)->toDateString();
    }
}
