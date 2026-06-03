scene.onOverlapTile(SpriteKind.Player, sprites.swamp.swampTile5, function (sprite, location) {
    mySprite.sayText("TOO DIRTY! TOO DIRTY! TOO DIRTY! TOO DIRTY! TOO DIRTY! ", 2000, false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    mySprite.sayText("upppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp!", 5000, false)
    mySprite.setImage(assets.image`BIG`)
    info.changeScoreBy(90)
})
scene.onOverlapTile(SpriteKind.Player, sprites.builtin.forestTiles0, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`transparency16`)
})
browserEvents.onWheel(function (dx, dy, dz) {
    mySprite2 = sprites.create(assets.image`Burger`, SpriteKind.Player)
})
browserEvents.Hyphen.onEvent(browserEvents.KeyEvent.Repeat, function () {
    music.play(music.stringPlayable("E E G G C5 C5 C5 C5 ", 10), music.PlaybackMode.UntilDone)
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.builtin.forestTiles15, function (sprite, location) {
    game.gameOver(false)
})
let myCorg: Corgio = null
let mySprite2: Sprite = null
let mySprite: Sprite = null
tiles.setTilemap(tilemap`level_0`)
mySprite = sprites.create(assets.image`Bread`, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
for (let value of tiles.getTilesByType(sprites.castle.tileDarkGrass2)) {
    tiles.placeOnTile(mySprite, value)
    tiles.setTileAt(value, assets.tile`myTile0`)
}
forever(function () {
    myCorg = corgio.create(SpriteKind.Player)
    myCorg.updateSprite(true)
    myCorg.verticalMovement(true)
    myCorg.horizontalMovement(true)
    myCorg.cameraFollow(true)
    myCorg.bark()
})
