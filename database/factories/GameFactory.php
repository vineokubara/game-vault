<?php

namespace Database\Factories;

use App\Models\Developer;
use App\Models\Game;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Game>
 */
class GameFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->sentence(3),
            'developer_id' => Developer::factory()->create()->id,
            'description' => $this->faker->paragraph(),
            'release_date' => $this->faker->date(),
        ];
    }
}
