<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class MapResouces extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        // return parent::toArray($request);
        $point = explode(",", $this->point);
        return [
            'name' => $this->name,
            'latitude' => $point[0],
            'longitude' => $point[1],
        ];
    }
}
