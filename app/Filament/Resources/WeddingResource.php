<?php

namespace App\Filament\Resources;

use App\Filament\Resources\WeddingResource\Pages;
use App\Filament\Resources\WeddingResource\RelationManagers;
use App\Models\Wedding;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class WeddingResource extends Resource
{
    protected static ?string $model = Wedding::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('General Info')
                    ->schema([
                        Forms\Components\Select::make('tenant_id')
                            ->relationship('tenant', 'business_name')
                            ->searchable()
                            ->required()
                            ->label('Wedding Organizer')
                            ->visible(fn () => auth()->user()->hasRole('super_admin'))
                            ->default(fn () => auth()->user()->tenants->first()?->id),
                        Forms\Components\Select::make('user_id')
                            ->relationship('user', 'name')
                            ->searchable()
                            ->required()
                            ->label('Bride/Groom'),
                        Forms\Components\Select::make('status')
                            ->options([
                                'planning' => 'Planning',
                                'booking' => 'Booking Vendor',
                                'final' => 'Final Preparation',
                                'completed' => 'Completed',
                            ])
                            ->default('planning')
                            ->required(),
                    ]),
                Forms\Components\Section::make('Wedding Details')
                    ->schema([
                        Forms\Components\TextInput::make('partner_1_name')
                            ->label('Partner 1')
                            ->required(),
                        Forms\Components\TextInput::make('partner_2_name')
                            ->label('Partner 2')
                            ->required(),
                        Forms\Components\DatePicker::make('wedding_date')
                            ->required(),
                        Forms\Components\TextInput::make('location'),
                        Forms\Components\TextInput::make('theme'),
                        Forms\Components\TextInput::make('budget_total')
                            ->numeric()
                            ->prefix('IDR')
                            ->default(0),
                    ])->columns(2),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('tenant.business_name')
                    ->label('WO')
                    ->searchable(),
                Tables\Columns\TextColumn::make('partner_1_name')
                    ->label('Couple')
                    ->formatStateUsing(fn ($record) => "$record->partner_1_name & $record->partner_2_name")
                    ->searchable(['partner_1_name', 'partner_2_name']),
                Tables\Columns\TextColumn::make('wedding_date')
                    ->date()
                    ->sortable(),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'planning' => 'gray',
                        'booking' => 'info',
                        'final' => 'warning',
                        'completed' => 'success',
                    }),
                Tables\Columns\TextColumn::make('budget_total')
                    ->money('IDR')
                    ->sortable(),
            ])
            ->filters([
                //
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
            RelationManagers\ChecklistsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListWeddings::route('/'),
            'create' => Pages\CreateWedding::route('/create'),
            'edit' => Pages\EditWedding::route('/{record}/edit'),
        ];
    }
}
