<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class GameListSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['Tetris', '1984-06-06', 'Alexey Pajitnov'],
            ['Super Mario Bros.', '1985-09-13', 'Nintendo'],
            ['The Legend of Zelda', '1986-02-21', 'Nintendo'],
            ['Sonic the Hedgehog', '1991-06-23', 'Sonic Team'],
            ['Doom', '1993-12-10', 'id Software'],
            ['Pokémon Red', '1996-02-27', 'Game Freak'],
            ['Pokémon Blue', '1996-02-27', 'Game Freak'],
            ['Final Fantasy VII', '1997-01-31', 'Square'],
            ['The Legend of Zelda: Ocarina of Time', '1998-11-21', 'Nintendo'],
            ['Half-Life 2', '2004-11-16', 'Valve'],
            ['World of Warcraft', '2004-11-23', 'Blizzard Entertainment'],
            ['Wii Sports', '2006-11-19', 'Nintendo'],
            ['Minecraft', '2011-11-18', 'Mojang Studios'],
            ['The Elder Scrolls V: Skyrim', '2011-11-11', 'Bethesda Game Studios'],
            ['Grand Theft Auto V', '2013-09-17', 'Rockstar Games'],
            ['The Last of Us', '2013-06-14', 'Naughty Dog'],
            ['The Witcher 3: Wild Hunt', '2015-05-19', 'CD Projekt Red'],
            ['Overwatch', '2016-05-24', 'Blizzard Entertainment'],
            ['The Legend of Zelda: Breath of the Wild', '2017-03-03', 'Nintendo'],
            ['Red Dead Redemption 2', '2018-10-26', 'Rockstar Games'],
            ['Elden Ring', '2022-02-25', 'FromSoftware'],
            ["Baldur's Gate 3", '2023-08-03', 'Larian Studios'],
        ];

        foreach ($data as [$gameName, $releaseDate, $developerName]) {
            $developerId = DB::table('developers')->where('name', $developerName)->value('id');

            if (! $developerId) {
                $developerId = DB::table('developers')->insertGetId([
                    'name' => $developerName,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $gameId = DB::table('games')->insertGetId([
                'name' => $gameName,
                'release_date' => $releaseDate,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('developer_game')->insert([
                'developer_id' => $developerId,
                'game_id' => $gameId,
            ]);
        }
    }
}
