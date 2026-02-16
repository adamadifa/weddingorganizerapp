<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ChecklistResource\Pages;
use App\Filament\Resources\ChecklistResource\RelationManagers;
use App\Models\Checklist;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class ChecklistResource extends Resource
{
    protected static ?string $model = Checklist::class;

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
                Forms\Components\TextInput::make('task_name')
                    ->required()
                    ->maxLength(255),
                Forms\Components\Select::make('assigned_to')
                    ->options([
                        'wo' => 'Wedding Organizer',
                        'bride' => 'Bride',
                        'groom' => 'Groom',
                    ])
                    ->default('wo')
                    ->required(),
                Forms\Components\DatePicker::make('due_date'),
                Forms\Components\Toggle::make('is_completed')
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
                Tables\Columns\TextColumn::make('task_name')
                    ->searchable(),
                Tables\Columns\TextColumn::make('assigned_to')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'wo' => 'info',
                        'bride' => 'success',
                        'groom' => 'primary',
                    }),
                Tables\Columns\TextColumn::make('due_date')
                    ->date()
                    ->sortable(),
                Tables\Columns\IconColumn::make('is_completed')
                    ->boolean(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('wedding')
                    ->relationship('wedding', 'partner_1_name')
                    ->getOptionLabelFromRecordUsing(fn ($record) => "{$record->partner_1_name} & {$record->partner_2_name}"),
                Tables\Filters\SelectFilter::make('assigned_to')
                    ->options([
                        'wo' => 'Wedding Organizer',
                        'bride' => 'Bride',
                        'groom' => 'Groom',
                    ]),
                 Tables\Filters\TernaryFilter::make('is_completed'),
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
            'index' => Pages\ListChecklists::route('/'),
            'create' => Pages\CreateChecklist::route('/create'),
            'edit' => Pages\EditChecklist::route('/{record}/edit'),
        ];
    }
}
