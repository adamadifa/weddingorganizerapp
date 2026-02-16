<?php

namespace App\Filament\Resources;

use App\Filament\Resources\VendorResource\Pages;
use App\Filament\Resources\VendorResource\RelationManagers;
use App\Models\Vendor;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class VendorResource extends Resource
{
    protected static ?string $model = Vendor::class;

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
                Forms\Components\TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                Forms\Components\Select::make('category')
                    ->options([
                        'Catering' => 'Catering',
                        'Decoration' => 'Decoration',
                        'Makeup' => 'Makeup',
                        'Photography' => 'Photography',
                        'Videography' => 'Videography',
                        'Music' => 'Music',
                        'Venue' => 'Venue',
                        'Attire' => 'Attire',
                        'Other' => 'Other',
                    ])
                    ->required(),
                Forms\Components\TextInput::make('default_price')
                    ->numeric()
                    ->prefix('IDR'),
                Forms\Components\TextInput::make('contact_phone')
                    ->tel(),
                Forms\Components\TextInput::make('contact_email')
                    ->email(),
                Forms\Components\TextInput::make('website')
                    ->url(),
                Forms\Components\Textarea::make('details')
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('rating_internal')
                    ->label('Internal Rating (0-5)')
                    ->numeric()
                    ->minValue(0)
                    ->maxValue(5)
                    ->step(0.1)
                    ->default(0),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->searchable(),
                Tables\Columns\TextColumn::make('category')
                    ->badge(),
                Tables\Columns\TextColumn::make('default_price')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('contact_phone'),
                Tables\Columns\TextColumn::make('rating_internal')
                    ->label('Rating')
                    ->numeric()
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('category')
                    ->options([
                        'Catering' => 'Catering',
                        'Decoration' => 'Decoration',
                        'Makeup' => 'Makeup',
                        'Photography' => 'Photography',
                        'Videography' => 'Videography',
                        'Music' => 'Music',
                        'Venue' => 'Venue',
                        'Attire' => 'Attire',
                        'Other' => 'Other',
                    ]),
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
            'index' => Pages\ListVendors::route('/'),
            'create' => Pages\CreateVendor::route('/create'),
            'edit' => Pages\EditVendor::route('/{record}/edit'),
        ];
    }
}
