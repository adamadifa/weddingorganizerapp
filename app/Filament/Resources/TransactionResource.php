<?php

namespace App\Filament\Resources;

use App\Filament\Resources\TransactionResource\Pages;
use App\Filament\Resources\TransactionResource\RelationManagers;
use App\Models\Transaction;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class TransactionResource extends Resource
{
    protected static ?string $model = Transaction::class;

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
                    ->live()
                    ->label('Wedding Event'),
                Forms\Components\Select::make('budget_item_id')
                    ->relationship('budgetItem', 'name', fn (Builder $query, Forms\Get $get) => 
                        $query->where('wedding_id', $get('wedding_id'))
                    )
                    ->searchable()
                    ->label('Budget Item (Optional)'),
                Forms\Components\Select::make('type')
                    ->options([
                        'expense' => 'Expense (Pengeluaran)',
                        'income' => 'Income (Pemasukan)',
                    ])
                    ->required(),
                Forms\Components\TextInput::make('amount')
                    ->required()
                    ->numeric()
                    ->prefix('IDR'),
                Forms\Components\DatePicker::make('transaction_date')
                    ->required()
                    ->default(now()),
                Forms\Components\TextInput::make('payment_method'),
                Forms\Components\Textarea::make('notes')
                    ->columnSpanFull(),
                Forms\Components\FileUpload::make('proof_file')
                    ->image()
                    ->directory('transaction-proofs'),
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
                Tables\Columns\TextColumn::make('type')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'income' => 'success',
                        'expense' => 'danger',
                    }),
                Tables\Columns\TextColumn::make('amount')
                    ->money('IDR')
                    ->sortable(),
                Tables\Columns\TextColumn::make('budgetItem.name')
                    ->label('For Item')
                    ->searchable()
                    ->placeholder('-'),
                Tables\Columns\TextColumn::make('transaction_date')
                    ->date()
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('wedding')
                    ->relationship('wedding', 'partner_1_name')
                    ->getOptionLabelFromRecordUsing(fn ($record) => "{$record->partner_1_name} & {$record->partner_2_name}"),
                Tables\Filters\SelectFilter::make('type')
                    ->options([
                        'income' => 'Income',
                        'expense' => 'Expense',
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
            'index' => Pages\ListTransactions::route('/'),
            'create' => Pages\CreateTransaction::route('/create'),
            'edit' => Pages\EditTransaction::route('/{record}/edit'),
        ];
    }
}
