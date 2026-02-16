<?php

namespace App\Filament\Resources\WeddingResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class ChecklistsRelationManager extends RelationManager
{
    protected static string $relationship = 'checklists';

    public function form(Form $form): Form
    {
        return $form
            ->schema([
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

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('task_name')
            ->columns([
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
                //
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make(),
                Tables\Actions\Action::make('import_templates')
                    ->label('Import Templates')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->form([
                        Forms\Components\Select::make('template_ids')
                            ->label('Select Templates')
                            ->multiple()
                            ->options(\App\Models\ChecklistTemplate::where('tenant_id', auth()->user()->tenants->first()?->id)->pluck('task_name', 'id'))
                            ->required(),
                    ])
                    ->action(function (array $data, \Livewire\Component $livewire) {
                        $wedding = $livewire->getOwnerRecord();
                        $templates = \App\Models\ChecklistTemplate::find($data['template_ids']);

                        foreach ($templates as $template) {
                            \App\Models\Checklist::create([
                                'tenant_id' => $wedding->tenant_id,
                                'wedding_id' => $wedding->id,
                                'task_name' => $template->task_name,
                                'assigned_to' => $template->assigned_to,
                                'due_date' => $wedding->wedding_date ? $wedding->wedding_date->subDays($template->days_before_wedding) : null,
                                'is_completed' => false,
                                'notes' => $template->notes,
                            ]);
                        }

                        \Filament\Notifications\Notification::make()
                            ->title('Checklist Imported')
                            ->success()
                            ->send();
                    }),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }
}
