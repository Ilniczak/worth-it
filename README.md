# What is a picking robot worth, if it asks for help?

[![tests](https://github.com/Ilniczak/worth-it/actions/workflows/tests.yml/badge.svg)](https://github.com/Ilniczak/worth-it/actions/workflows/tests.yml)

A page with sliders and one number: the highest price a warehouse can pay for a robot station that picks products, compared with people who do
the same job in 2027. Robot makers do not publish prices, so I turned the question around.

**[Try it in the browser](https://ilniczak.github.io/worth-it/)**. Five examples show how it works, and every slider says what it means, so you don't need to know warehouses or robots. You can also download `index.html` and open it. It is one file, it needs no installation and no internet.

[![The page](media/page.png)](https://ilniczak.github.io/worth-it/)

## What I learned from it

With my starting values: a robot with 400 picks per hour next to a person with 300, two shifts, five years of use.

- **The same robot is worth 554,000 zł in Poland and 1,228,000 zł in Germany.** An hour of work at the minimum wage costs the employer 42 zł here and 93 zł there.
  In this model a Polish robot maker that sells only at home gives up more than half of the price.
- **How long one call for help takes matters more than how many there are.** With 70 calls per 1,000 picks the robot loses 12% of its value if somebody
  answers from a screen in 6 seconds. It loses 75% if somebody has to walk over. A station that costs 400,000 zł pays off with up to 184 calls from a screen, but only 18 on foot.
- **A mistake that nobody notices costs as much as 154 calls for help**, if one mistake costs 40 zł. A robot that says "I am not sure" is worth more than a
  robot that is right a little more often and never says anything.
- **One shift is rarely enough.** At the minimum wage in Poland it supports a station for only 277,000 zł.

The third point is why I built [second-try](https://github.com/Ilniczak/second-try), where a robot notices from its own gripper that a grasp failed.

## How sure are the numbers?

Wages, contributions, the exchange rate and the number of calls (15 per 1,000 picks at 60 real robots) have sources, listed at the bottom of the page. The rest are my assumptions, and
the biggest one is how fast a person works at the same station. With 200 picks per hour instead of 300 the robot is worth 836,000 zł, with 450 only 367,000 zł. Measure this
in your own warehouse before you believe the result.

The model leaves out floor space, integration with the warehouse software, redundancy pay and the value of shifts that nobody wants to work.

## Check it

```bash
node --test        # tests, no packages needed
node numbers.js    # every number in this file
```

The formula is about 40 lines at the end of `index.html`. MIT licence.

I built this with Claude Code. The question, the sources and the choice of what to compare are open to criticism, so please open an issue.
