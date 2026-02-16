<?php

namespace App\Filament\Resources;

use App\Filament\Resources\BudgetItemResource\Pages;
use App\Filament\Resources\BudgetItemResource\RelationManagers;
use App\Models\BudgetItem;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class BudgetItemResource extends Resource
{
    protected static ?string $model = BudgetItem::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('tenant_id')
                    ->relationship('tenant', 'business_name')
                    ->searchable()
                    ->required()
                    ->label('Wedding Organizer')
                    ->visible(fn () => auth()->user()->hasRole('super_admin'))
                    ->default(fn () => auth()->user()->tenants->first()?->id),
                Forms\Components\Select::make('wedding_id')
                    ->relationship('wedding', 'partner_1_name')
                    ->getOptionLabelFromRecordUsing(fn ($record) => "{$record->partner_1_name} & {$record->partner_2_name}")
                    ->searchable()
                    ->required()
                    ->label('Wedding Event'),
                Forms\Components\TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('estimated_cost')
                    ->required()
                    ->numeric()
                    ->prefix('IDR')
                    ->default(0),
                Forms\Components\TextInput::make('actual_cost')
                    ->numeric()
                    ->prefix('IDR')
                    ->default(0),
                Forms\Components\TextInput::make('paid_amount')
                    ->numeric()
                    ->prefix('IDR')
                    ->default(0),
                Forms\Components\Select::make('status')
                    ->options([
                        'unpaid' => 'Unpaid',
                        'partial' => 'Partial',
                        'paid' => 'Paid',
                    ])
                    ->default('unpaid')
                    ->required(),
                Forms\Components\Textarea::make('notes')
                    ->columnSpanFull(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('wedding.partner_1_name')
                    ->label('Wedding')
                    ->formatStateUsing(fn ($record) => "{$record->wedding->partner_1_name} & {$record->wedding->partner_2_name}")
                    ->searchable(),
                Tables\Columns\TextColumn::make('name')
                    ->searchable(),
                Tables\Columns\TextColumn::make('estimated_cost')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('actual_cost')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('paid_amount')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'unpaid' => 'danger',
                        'partial' => 'warning',
                        'paid' => 'success',
                    }),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('wedding')
                    ->relationship('wedding', 'partner_1_name')
                    ->getOptionLabelFromRecordUsing(fn ($record) => "{$record->partner_1_name} & {$record->partner_2_name}"),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListBudgetItems::route('/'),
            'create' => Pages\CreateBudgetItem::route('/create'),
            'edit' => Pages\EditBudgetItem::route('/{record}/edit'),
        ];
    }
}
