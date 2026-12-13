<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class brand extends Model
{
    public const UPDATED_AT = null;

   protected function casts(): array
    {
        return [
            'id' => 'integer',
            'status' => 'boolean',
        ];
    }
    public function scopeActive(Builder $query): void
    {
        $query->where('status', 1);
    }
        public function pagination($perPage = 2)
    {
        return $this->paginate($perPage);
    }
    use SoftDeletes;
}
