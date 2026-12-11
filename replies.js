const { random } = require('./utils')
const {
  REPLY_TYPES: {
    BOUT_START,
    YOU_WIN,
    MOVE_SUCCESS,
    MOVE_FAILED,
    MOVE_INVALID,
    NO_MOVE,
    NEXT_TURN,
    TRY_AGAIN,
    YOU_LOSE
  }
} = require('./constants')

// "fists" is the only plural item; everything else takes a/an.
const withArticle = (item) => {
  if (item === 'fists') return 'bare fists'
  return `${/^[aeiou]/i.test(item) ? 'an' : 'a'} ${item}`
}

const genReply = (
  type,
  replyData = {}
) => {
  const {
    playerName,
    damage,
    health,
    attemptedMove,
    nextPlayerName,
    challengerName,
    challengerItem,
    challengerMove,
    opponentName,
    opponentItem,
    opponentMove
  } = replyData
  const dmg = `${damage} damage`
  const hp = `${health} HP`

  const REPLIES = {
    [BOUT_START]: () => {
      const intro = random([
        'Game on!',
        'Let the bout begin!',
        'Fighters, take your corners!',
        'A challenge has been accepted!',
        'Ding ding ding!',
        'It\'s on!'
      ])
      const loadout = random([
        `@${challengerName} wields ${withArticle(challengerItem)} (try #${challengerMove}). @${opponentName} counters with ${withArticle(opponentItem)} (try #${opponentMove}).`,
        `@${challengerName} grabs ${withArticle(challengerItem)} (#${challengerMove}), and @${opponentName} picks up ${withArticle(opponentItem)} (#${opponentMove}).`,
        `In one corner, @${challengerName} with ${withArticle(challengerItem)} (#${challengerMove}). In the other, @${opponentName} with ${withArticle(opponentItem)} (#${opponentMove}).`
      ])
      const firstMove = random([
        `@${challengerName}, you're up first. Reply with a hashtag move!`,
        `@${challengerName} strikes first. Reply with a hashtag to attack!`,
        `Challenger goes first. Your move, @${challengerName}!`
      ])
      return `${intro} ${loadout} ${firstMove}`
    },
    [YOU_WIN]: [
      'Knockout! You win! ',
      'That\'s the bout. Victory is yours! ',
      'Down they go! You win! ',
      'And that\'s the final blow. You win! ',
      'Flawless... well, close enough. You win! ',
      'Your opponent hits the mat. Winner! '
    ],
    [MOVE_SUCCESS]: [
      `Direct hit! ${playerName} takes ${dmg} and has ${hp} left. `,
      `${playerName} tried to dodge but ate ${dmg}. ${hp} left. `,
      `Solid hit for ${dmg}. ${playerName} is down to ${hp}. `,
      `Ouch! That's ${dmg} to ${playerName}, who has ${hp} remaining. `,
      `${playerName} did not like that. ${dmg}, ${hp} left. `,
      `Down, but not out! ${playerName} takes ${dmg} and hangs on with ${hp}. `,
      `That one landed. ${playerName} takes ${dmg}, leaving ${hp}. `,
      `${playerName} staggers back after ${dmg}. ${hp} to go. `
    ],
    [MOVE_FAILED]: [
      'Your attack missed! ',
      'Whiff! Nothing but air. ',
      'You trip over a rock. ',
      'So close! You miss by an inch. ',
      'You miss and hit a tree instead. ',
      'It looked great, but it didn\'t connect. ',
      'They dodged it! ',
      'Blocked! ',
      'You wind up, hesitate, and miss. '
    ],
    [MOVE_INVALID]: [
      `You don't know #${attemptedMove}! Stick to your weapon's moves. `,
      `#${attemptedMove}? That's not one of your moves. `,
      `Nice try, but #${attemptedMove} isn't in your arsenal. `,
      `You reach for #${attemptedMove} and find nothing. Wrong weapon! `,
      `#${attemptedMove} isn't a move you can use. Your turn is spent. `
    ],
    [NO_MOVE]: [
      'No move found! Attack by replying with your weapon\'s hashtag move. ',
      'You forgot your move! Include it as a hashtag. ',
      'What\'s your attack? Reply with a hashtag move. ',
      'Talk is cheap. Reply with a hashtag move to attack. '
    ],
    [NEXT_TURN]: [
      `Your move, @${nextPlayerName}!`,
      `Your turn, @${nextPlayerName}.`,
      `Strike back, @${nextPlayerName}!`,
      `How will you respond, @${nextPlayerName}?`,
      `Over to you, @${nextPlayerName}.`,
      `@${nextPlayerName}, you're up!`,
      `Next up: @${nextPlayerName}!`
    ],
    [TRY_AGAIN]: [
      `It's still your turn, and @${nextPlayerName} is waiting.`,
      `Make a move! @${nextPlayerName} is losing patience.`,
      `Take your turn soon, or it passes to @${nextPlayerName}!`,
      `@${nextPlayerName} is itching to go, but you're up first.`
    ],
    [YOU_LOSE]: [
      `Better luck next time, @${nextPlayerName}.`,
      `You'll get 'em next time, @${nextPlayerName}!`,
      `Shoot, I was rooting for @${nextPlayerName}!`,
      `It was close, @${nextPlayerName}. Rematch?`,
      `Tough loss, @${nextPlayerName}. Good fight, though!`,
      `A little more training and you'll win next time, @${nextPlayerName}!`,
      `It was anyone's game. I sense a comeback, @${nextPlayerName}!`
    ]
  }

  const reply = REPLIES[type]
  return typeof reply === 'function' ? reply() : random(reply)
}

module.exports = { genReply }
