<?php

namespace App\Filament\Resources\Promotions;

use App\Filament\Resources\Promotions\Pages\ManagePromotions;
use App\Filament\Support\ContentFields;
use App\Models\Promotion;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;
use UnitEnum;

class PromotionResource extends Resource
{
    protected static ?string $model = Promotion::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedReceiptPercent;

    protected static string|UnitEnum|null $navigationGroup = 'Сайт';

    protected static ?int $navigationSort = 2;

    protected static ?string $navigationLabel = 'Акции';

    protected static ?string $modelLabel = 'акция';

    protected static ?string $pluralModelLabel = 'акции';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Grid::make(['default' => 1, 'md' => 2])->schema([
                TextInput::make('label')
                    ->label('Подпись над названием')
                    ->required()
                    ->maxLength(60)
                    ->default('Специальное предложение')
                    ->datalist(['Постоянное предложение', 'Специальное предложение', 'Праздничное предложение', 'Выгодно вместе']),
                TextInput::make('title')->label('Название')->required()->maxLength(120),
            ]),
            Grid::make(['default' => 1, 'md' => 2])->schema([
                TextInput::make('percent')
                    ->label('Скидка, %')
                    ->required()
                    ->integer()
                    ->minValue(1)
                    ->maxValue(99)
                    ->suffix('%'),
                TextInput::make('applies_to')
                    ->label('На что')
                    ->required()
                    ->maxLength(120)
                    ->placeholder('на услуги химчистки'),
            ]),
            Textarea::make('condition')
                ->label('Условие')
                ->helperText('Одно-два предложения: когда и для кого действует скидка.')
                ->rows(2)
                ->maxLength(300),
            DatePicker::make('ends_on')
                ->label('Действует до')
                ->helperText('Включительно. Пусто — постоянная акция. На следующий день после даты сайт сам её уберёт.')
                ->native(false)
                ->displayFormat('d.m.Y'),
            Grid::make(['default' => 1, 'md' => 2])->schema([
                ContentFields::image('photo', 'Фото в карточке', 'Горизонтальный кадр 3:2.'),
                Select::make('focus')
                    ->label('Какую часть фото показывать')
                    ->options([
                        'center 15%' => 'Верх',
                        'center 30%' => 'Чуть выше центра',
                        'center 45%' => 'Центр',
                        'center 60%' => 'Чуть ниже центра',
                        'center 75%' => 'Низ',
                    ])
                    ->default('center 45%')
                    ->native(false),
            ]),
            Toggle::make('is_active')->label('Показывать на сайте')->default(true),
        ])->columns(1);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('sort')
            ->reorderable('sort')
            ->columns([
                ImageColumn::make('photo')->label('')->disk('public')->imageHeight(52),
                TextColumn::make('title')->label('Акция')->searchable()->description(fn (Promotion $record): string => "{$record->percent}% {$record->applies_to}"),
                TextColumn::make('ends_on')
                    ->label('Срок')
                    ->formatStateUsing(fn (Promotion $record): string => match (true) {
                        $record->ends_on === null => 'Постоянная',
                        $record->isExpired() => 'Закончилась '.$record->ends_on->format('d.m.Y'),
                        default => 'До '.$record->ends_on->format('d.m.Y'),
                    })
                    ->placeholder('Постоянная')
                    ->color(fn (Promotion $record): ?string => $record->isExpired() ? 'gray' : null),
                ToggleColumn::make('is_active')->label('На сайте'),
            ])
            ->recordActions([EditAction::make()->slideOver(), DeleteAction::make()])
            ->emptyStateHeading('Акций пока нет');
    }

    public static function getPages(): array
    {
        return ['index' => ManagePromotions::route('/')];
    }
}
