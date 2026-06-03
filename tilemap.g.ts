// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level_1":
            case "level_1":return tiles.createTilemap(hex`1000100002010101010101010101010101010101020202010101010101010101010101010101020202010101010101010101010101010101020101010101010101010101010101010201010101010101010101010101010102020202020101010101010101010101010101010201010101010101010101010101010102020101010101010101010101010101010202010101010101010101010101010101020201010101010101010101010101010102020101010101010101010101010101010202010101010101010101010101010101020201010101010101010101010101010102010101010101010101010101010101010201010101010101010101010101010101`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
`, [myTiles.transparency16,sprites.castle.tileDarkGrass3,sprites.castle.tileDarkGrass2], TileScale.Sixteen);
            case "level_0":
            case "level_0":return tiles.createTilemap(hex`1000100001010101010101010101010101010101010101010108070109070101010101010101030101010101010101010101010101010301010101010201010105010101010104030301010101010101010101010101030404010101010102010101010101040404030303010101010101010101010304030303030101010102010101010103030301010101020101010101010101030303010101010101010101010301060303030301010101020101010303010103030303010102020101030303010101010303030101010103030301010101010101010301030303030101010501010101010103030301010101010101010101010101010101010101010101010101`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . 2 . . . . . . . . . . . . . 
. . . 2 2 . . . . . . . . . . . 
. 2 2 2 . . . . . . . . . . . . 
. . 2 . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
2 . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
`, [myTiles.transparency16,sprites.castle.tileDarkGrass3,myTiles.tile2,sprites.castle.tileDarkGrass1,sprites.builtin.forestTiles0,sprites.builtin.forestTiles15,sprites.swamp.swampTile1,sprites.swamp.swampTile5,sprites.swamp.swampTile18,sprites.swamp.swampTile10], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile0":
            case "tile2":return tile2;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
