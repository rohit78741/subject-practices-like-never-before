// Starting content. Your saves in the admin site replace it.
export default {
 "help": "Each page is one skill. Edit text freely. Each page has written lessons, numbered 1, 2, 3 from the top. In wrong_explain, 'lesson' is the number of the lesson that fixes that mistake. difficulty: 1 easy, 2 medium, 3 hard. M{1,2;3,4} draws a matrix. my_video_url is optional: paste a link to your own video.",
 "settings": {
  "site_title": "Maths practice: Class 9 to Engineering",
  "payment_link": "",
  "price_text": "One-time fee: set your price"
 },
 "levels": [
  {
   "id": "c9",
   "name": "Class 9",
   "free": true
  },
  {
   "id": "c10",
   "name": "Class 10",
   "free": true
  },
  {
   "id": "c11",
   "name": "Class 11",
   "free": true
  },
  {
   "id": "c12",
   "name": "Class 12",
   "free": true
  },
  {
   "id": "eng",
   "name": "Engineering (1st semester)",
   "free": false
  }
 ],
 "pages": [
  {
   "id": "lin9",
   "level": "c9",
   "name": "Linear equations in two variables",
   "lessons": [
    {
     "title": "Turning words into an equation",
     "explain": "Give each unknown price a letter. The number in front of a letter is how many of that thing there are, and the total goes on the other side of the equals sign.",
     "example": "A cup costs ₹x and a plate costs ₹y. 4 cups and 1 plate cost ₹90. Write the equation.",
     "steps": [
      "4 cups cost 4 × x = 4x.",
      "1 plate costs y.",
      "Together they cost 4x + y.",
      "The total is 90, so 4x + y = 90.",
      "Check: the 4 belongs to x because there are 4 cups."
     ],
     "my_video_url": ""
    },
    {
     "title": "Checking a solution and finding a missing value",
     "explain": "A point (x, y) is a solution when putting both numbers in makes the left side equal the right side. The first number is always x.",
     "example": "(1, k) is a solution of 2x − y = 5. Find k.",
     "steps": [
      "Put x = 1: 2·1 − k = 5.",
      "So 2 − k = 5.",
      "Move 2 across: −k = 5 − 2 = 3.",
      "So k = −3.",
      "Check: 2·1 − (−3) = 2 + 3 = 5. ✓"
     ],
     "my_video_url": ""
    },
    {
     "title": "Standard form ax + by + c = 0",
     "explain": "Every linear equation in two variables can be written as ax + by = c, or ax + by + c = 0. The letters stay on one side and the plain number on the other.",
     "example": "3 apples (₹x each) and 2 bananas (₹y each) cost ₹40. Write it in standard form.",
     "steps": [
      "The cost of the fruit is 3x + 2y.",
      "It equals the total: 3x + 2y = 40.",
      "Move 40 across: 3x + 2y − 40 = 0.",
      "So a = 3, b = 2 and c = −40."
     ],
     "my_video_url": ""
    },
    {
     "title": "Where a line cuts the axes",
     "explain": "On the y-axis x is 0, and on the x-axis y is 0. Put that zero in and solve for the other letter.",
     "example": "Where does 2x + 5y = 10 cut each axis?",
     "steps": [
      "y-axis: put x = 0, so 5y = 10 and y = 2. The point is (0, 2).",
      "x-axis: put y = 0, so 2x = 10 and x = 5. The point is (5, 0).",
      "Plot (0, 2) and (5, 0) and join them to draw the line.",
      "A point on the y-axis always looks like (0, something)."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Which point is a solution of 2x + 3y = 12?",
     "correct": "(3, 2)",
     "wrong": [
      "(2, 3)",
      "(6, 1)",
      "(4, 2)"
     ],
     "wrong_explain": [
      {
       "mistake": "You swapped x and y. In (2, 3), x = 2: 2·2 + 3·3 = 13, not 12.",
       "lesson": 2
      },
      {
       "mistake": "2·6 + 3·1 = 15. Put both values in and check the total is 12.",
       "lesson": 2
      },
      {
       "mistake": "2·4 + 3·2 = 14. Check the left side equals 12.",
       "lesson": 2
      }
     ],
     "worked_answer": "Put x = 3 and y = 2 in: 2·3 + 3·2 = 6 + 6 = 12. It works."
    },
    {
     "difficulty": 2,
     "question": "(2, k) is a solution of 3x − y = 4. Find k.",
     "correct": "2",
     "wrong": [
      "−2",
      "10",
      "−10"
     ],
     "wrong_explain": [
      {
       "mistake": "Sign slip: 6 − k = 4 gives k = 6 − 4 = 2.",
       "lesson": 2
      },
      {
       "mistake": "You added 6 and 4. Move 6 across: −k = 4 − 6.",
       "lesson": 2
      },
      {
       "mistake": "Two sign slips. 6 − k = 4 means k = 2.",
       "lesson": 2
      }
     ],
     "worked_answer": "Put x = 2, y = k: 6 − k = 4, so k = 2."
    },
    {
     "difficulty": 2,
     "question": "Where does the line 3x + 2y = 12 cut the y-axis?",
     "correct": "(0, 6)",
     "wrong": [
      "(4, 0)",
      "(0, 4)",
      "(6, 0)"
     ],
     "wrong_explain": [
      {
       "mistake": "(4, 0) is where it cuts the x-axis (put y = 0).",
       "lesson": 4
      },
      {
       "mistake": "You divided 12 by 3, but with x = 0 only 2y is left.",
       "lesson": 4
      },
      {
       "mistake": "On the y-axis x is 0, so the point looks like (0, something).",
       "lesson": 4
      }
     ],
     "worked_answer": "On the y-axis x = 0, so 2y = 12 and y = 6. The point is (0, 6)."
    },
    {
     "difficulty": 3,
     "question": "A pen costs ₹x and a notebook ₹y. 2 pens and 3 notebooks cost ₹50. Which equation fits?",
     "correct": "2x + 3y = 50",
     "wrong": [
      "3x + 2y = 50",
      "2x + 3y + 50 = 0",
      "x + y = 50"
     ],
     "wrong_explain": [
      {
       "mistake": "x is the pen price and there are 2 pens, so it's 2x, not 3x.",
       "lesson": 1
      },
      {
       "mistake": "The total is 50, so 50 sits on the other side: 2x + 3y = 50.",
       "lesson": 3
      },
      {
       "mistake": "You need the counts: 2 pens and 3 notebooks.",
       "lesson": 1
      }
     ],
     "worked_answer": "2 pens cost 2x, 3 notebooks cost 3y, and together they cost 50: 2x + 3y = 50."
    }
   ],
   "homework": [
    {
     "question": "Find two different solutions of x + 2y = 6.",
     "answer": "For example (6, 0) and (0, 3). Any (x, y) with x + 2y = 6 works."
    },
    {
     "question": "Where does 4x − y = 8 cut the x-axis and the y-axis?",
     "answer": "x-axis: y = 0 gives (2, 0). y-axis: x = 0 gives (0, −8)."
    }
   ]
  },
  {
   "id": "pair10",
   "level": "c10",
   "name": "Solving a pair of linear equations",
   "lessons": [
    {
     "title": "Pair of linear equations",
     "explain": "With two equations the answer is the one pair (x, y) that makes both true. Always check your answer in both equations.",
     "example": "Is (3, 1) the solution of x + y = 4 and x − y = 2?",
     "steps": [
      "First equation: 3 + 1 = 4. ✓",
      "Second equation: 3 − 1 = 2. ✓",
      "Both hold, so (3, 1) is the solution.",
      "Compare (1, 3): 1 + 3 = 4 works, but 1 − 3 = −2, not 2. Order matters."
     ],
     "my_video_url": ""
    },
    {
     "title": "Substitution method",
     "explain": "Make one letter the subject of one equation, then put that into the other equation.",
     "example": "Solve x + 2y = 8 and x − y = 2.",
     "steps": [
      "From x − y = 2, move y across: x = y + 2.",
      "Put it into the first: (y + 2) + 2y = 8.",
      "So 3y + 2 = 8, 3y = 6 and y = 2.",
      "Then x = 2 + 2 = 4.",
      "Check: 4 + 4 = 8 ✓ and 4 − 2 = 2 ✓."
     ],
     "my_video_url": ""
    },
    {
     "title": "Elimination method",
     "explain": "Add or subtract the two equations so that one letter disappears.",
     "example": "Solve x + y = 7 and x − y = 3.",
     "steps": [
      "Add them: (x + y) + (x − y) = 7 + 3, so 2x = 10.",
      "x = 5.",
      "Put x = 5 into x + y = 7: y = 2.",
      "Check the other one: 5 − 2 = 3. ✓"
     ],
     "my_video_url": ""
    },
    {
     "title": "Word problem: ages",
     "explain": "Use one letter for one person, write the other person using it, and add the same number of years to both people.",
     "example": "A mother is 4 times as old as her daughter. In 5 years she will be 3 times as old. How old is the daughter now?",
     "steps": [
      "Daughter now = d, so mother now = 4d.",
      "In 5 years: daughter d + 5, mother 4d + 5.",
      "Equation: 4d + 5 = 3(d + 5) = 3d + 15.",
      "So d = 10. The daughter is 10 (the mother is 40).",
      "Check: in 5 years 45 = 3 × 15. ✓ Answer the person the question asks about."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Solve x + y = 10 and x − y = 2.",
     "correct": "x = 6, y = 4",
     "wrong": [
      "x = 4, y = 6",
      "x = 8, y = 2",
      "x = 5, y = 5"
     ],
     "wrong_explain": [
      {
       "mistake": "You swapped them. Check x − y = 2: 4 − 6 = −2.",
       "lesson": 3
      },
      {
       "mistake": "8 − 2 = 6, not 2. Add the two equations to find x first.",
       "lesson": 3
      },
      {
       "mistake": "5 − 5 = 0, not 2. Both equations must hold.",
       "lesson": 3
      }
     ],
     "worked_answer": "Add the equations: 2x = 12, so x = 6. Then y = 10 − 6 = 4."
    },
    {
     "difficulty": 2,
     "question": "Solve 2x + 3y = 13 and x − y = −1.",
     "correct": "x = 2, y = 3",
     "wrong": [
      "x = 3, y = 2",
      "x = −2, y = 3",
      "x = 1, y = 2"
     ],
     "wrong_explain": [
      {
       "mistake": "Swapped. Check x − y = −1: 3 − 2 = 1, not −1.",
       "lesson": 2
      },
      {
       "mistake": "Sign slip: x = y − 1 = 3 − 1 = 2.",
       "lesson": 2
      },
      {
       "mistake": "Check the first equation: 2·1 + 3·2 = 8, not 13.",
       "lesson": 2
      }
     ],
     "worked_answer": "From the second: x = y − 1. Substitute: 2(y − 1) + 3y = 13, so 5y = 15, y = 3 and x = 2."
    },
    {
     "difficulty": 3,
     "question": "A father is 3 times as old as his son. In 10 years he will be twice as old as his son. How old is the son now?",
     "correct": "10",
     "wrong": [
      "30",
      "20",
      "5"
     ],
     "wrong_explain": [
      {
       "mistake": "30 is the father's age now. The question asks for the son.",
       "lesson": 4
      },
      {
       "mistake": "Add 10 years to both people: 3s + 10 = 2(s + 10).",
       "lesson": 4
      },
      {
       "mistake": "Check it: son 5, father 15. In 10 years 25 is not twice 15.",
       "lesson": 4
      }
     ],
     "worked_answer": "Let son = s, father = 3s. In 10 years: 3s + 10 = 2(s + 10), so s = 10."
    }
   ],
   "homework": [
    {
     "question": "Solve 3x + 2y = 11 and 2x − y = 5 by elimination.",
     "answer": "Double the second: 4x − 2y = 10. Add: 7x = 21, so x = 3, y = 1."
    },
    {
     "question": "Two numbers add up to 30 and differ by 6. Find them.",
     "answer": "x + y = 30, x − y = 6, so x = 18 and y = 12."
    }
   ]
  },
  {
   "id": "cons10",
   "level": "c10",
   "name": "One, none or many solutions",
   "lessons": [
    {
     "title": "Checking for solutions",
     "explain": "Two straight lines can cross once (one solution), be parallel (no solution) or be the same line (infinitely many solutions).",
     "example": "How many solutions do x + y = 2 and x − y = 0 have?",
     "steps": [
      "Add them: 2x = 2, so x = 1.",
      "Then y = 1.",
      "Check both: 1 + 1 = 2 ✓ and 1 − 1 = 0 ✓.",
      "The lines cross at (1, 1), so there is exactly one solution."
     ],
     "my_video_url": ""
    },
    {
     "title": "Nature of solutions (ratios)",
     "explain": "For a₁x + b₁y = c₁ and a₂x + b₂y = c₂ compare a₁/a₂, b₁/b₂ and c₁/c₂. If a₁/a₂ ≠ b₁/b₂: one solution. If a₁/a₂ = b₁/b₂ ≠ c₁/c₂: no solution. If all three are equal: infinitely many.",
     "example": "For which k do kx + 2y = 3 and 6x + 4y = 1 have no solution?",
     "steps": [
      "No solution needs a₁/a₂ = b₁/b₂, so k/6 = 2/4.",
      "Keep top-over-bottom in the same order for each ratio.",
      "k/6 = 1/2, so k = 3.",
      "Now check c₁/c₂ = 3/1 = 3, which is not 1/2. ✓ So k = 3.",
      "Match the a ratio with the b ratio, never with the c ratio."
     ],
     "my_video_url": ""
    },
    {
     "title": "What the ratios mean for the lines",
     "explain": "One solution means the lines cross, no solution means they are parallel, and infinitely many means they are the same line. Two straight lines never meet exactly twice.",
     "example": "Describe the lines x + 3y = 4 and 3x + 9y = 12.",
     "steps": [
      "The second equation is 3 × the first.",
      "So a₁/a₂ = b₁/b₂ = c₁/c₂ = 1/3.",
      "They are the same line, drawn twice.",
      "Every point on it is a solution: infinitely many solutions."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "The lines x + 2y = 4 and 2x + 4y = 8 are…",
     "correct": "the same line: infinitely many solutions",
     "wrong": [
      "parallel: no solution",
      "crossing: exactly one solution",
      "perpendicular: exactly one solution"
     ],
     "wrong_explain": [
      {
       "mistake": "Parallel needs a₁/a₂ = b₁/b₂ but a different c ratio. Here all three match.",
       "lesson": 2
      },
      {
       "mistake": "Crossing needs a₁/a₂ ≠ b₁/b₂. Here they are equal.",
       "lesson": 2
      },
      {
       "mistake": "The second equation is just 2 × the first, so it is the same line.",
       "lesson": 3
      }
     ],
     "worked_answer": "a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2, c₁/c₂ = 4/8 = 1/2. All three ratios are equal, so it is the same line."
    },
    {
     "difficulty": 2,
     "question": "How many solutions do x + 2y = 3 and 2x + 4y = 7 have?",
     "correct": "none",
     "wrong": [
      "exactly one",
      "infinitely many",
      "exactly two"
     ],
     "wrong_explain": [
      {
       "mistake": "One solution needs a₁/a₂ ≠ b₁/b₂. Here both are 1/2.",
       "lesson": 2
      },
      {
       "mistake": "Infinitely many needs c₁/c₂ to match too. 3/7 ≠ 1/2.",
       "lesson": 2
      },
      {
       "mistake": "Two straight lines meet 0, 1 or infinitely many times, never exactly twice.",
       "lesson": 3
      }
     ],
     "worked_answer": "a₁/a₂ = b₁/b₂ = 1/2, but c₁/c₂ = 3/7. The lines are parallel, so there is no solution."
    },
    {
     "difficulty": 3,
     "question": "For which k do kx + 3y = 5 and 2x + 6y = 9 have no solution?",
     "correct": "k = 1",
     "wrong": [
      "k = 4",
      "k ≠ 1",
      "k = 10/9"
     ],
     "wrong_explain": [
      {
       "mistake": "You flipped a ratio (k/2 = 6/3). Use a₁/a₂ = b₁/b₂: k/2 = 3/6.",
       "lesson": 2
      },
      {
       "mistake": "k ≠ 1 is the condition for exactly one solution.",
       "lesson": 2
      },
      {
       "mistake": "You matched k/2 with the c ratio 5/9. Match it with b₁/b₂ instead.",
       "lesson": 2
      }
     ],
     "worked_answer": "No solution needs k/2 = 3/6 ≠ 5/9. So k/2 = 1/2 and k = 1 (and 3/6 ≠ 5/9 holds)."
    }
   ],
   "homework": [
    {
     "question": "Without solving, decide: 3x − y = 2 and 6x − 2y = 4.",
     "answer": "3/6 = −1/−2 = 2/4, all equal: the same line, infinitely many solutions."
    },
    {
     "question": "Find k so that 2x + 3y = 7 and 4x + ky = 14 have infinitely many solutions.",
     "answer": "2/4 = 3/k = 7/14 = 1/2, so k = 6."
    }
   ]
  },
  {
   "id": "line11",
   "level": "c11",
   "name": "Straight lines: slope and meeting points",
   "lessons": [
    {
     "title": "Slope of a straight line",
     "explain": "Slope = change in y ÷ change in x = (y₂ − y₁)/(x₂ − x₁). Take both differences in the same order.",
     "example": "Find the slope of the line through (2, 1) and (5, 10).",
     "steps": [
      "Change in y: 10 − 1 = 9.",
      "Change in x: 5 − 2 = 3.",
      "Slope = 9 ÷ 3 = 3.",
      "The y change goes on top (rise over run)."
     ],
     "my_video_url": ""
    },
    {
     "title": "Parallel lines",
     "explain": "Parallel lines have the same slope. In y = mx + c, m is the slope.",
     "example": "Find the line parallel to y = 3x − 4 that passes through (0, 2).",
     "steps": [
      "The slope of y = 3x − 4 is 3.",
      "A parallel line also has slope 3: y = 3x + c.",
      "It passes through (0, 2), so c = 2.",
      "The line is y = 3x + 2."
     ],
     "my_video_url": ""
    },
    {
     "title": "Perpendicular lines",
     "explain": "Perpendicular slopes multiply to −1: m₁ × m₂ = −1. Flip the fraction and change the sign.",
     "example": "Find the slope of a line perpendicular to y = 4x + 1.",
     "steps": [
      "The given slope is 4.",
      "Flip it: 1/4. Change the sign: −1/4.",
      "Check: 4 × (−1/4) = −1. ✓",
      "Only changing the sign (−4) is wrong: 4 × (−4) = −16."
     ],
     "my_video_url": ""
    },
    {
     "title": "Point of intersection",
     "explain": "The meeting point of two lines is the solution of their two equations. If three lines meet at one point, find where two meet, then put that point into the third.",
     "example": "x + y = 5, x − y = 1 and kx + y = 8 meet at one point. Find k.",
     "steps": [
      "Add the first two: 2x = 6, so x = 3.",
      "Then y = 5 − 3 = 2. The point is (3, 2).",
      "Put (3, 2) into the third line: 3k + 2 = 8.",
      "3k = 6, so k = 2."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find the slope of the line through (1, 2) and (3, 8).",
     "correct": "3",
     "wrong": [
      "1/3",
      "−3",
      "5"
     ],
     "wrong_explain": [
      {
       "mistake": "You put the x change on top. Slope is rise over run: change in y ÷ change in x.",
       "lesson": 1
      },
      {
       "mistake": "Sign slip: take both differences in the same order.",
       "lesson": 1
      },
      {
       "mistake": "Divide the y change by the x change: 6 ÷ 2.",
       "lesson": 1
      }
     ],
     "worked_answer": "Slope = (y₂ − y₁)/(x₂ − x₁) = (8 − 2)/(3 − 1) = 6/2 = 3."
    },
    {
     "difficulty": 2,
     "question": "A line is perpendicular to y = 2x + 5. What is its slope?",
     "correct": "−1/2",
     "wrong": [
      "2",
      "1/2",
      "−2"
     ],
     "wrong_explain": [
      {
       "mistake": "Slope 2 gives a parallel line, not a perpendicular one.",
       "lesson": 2
      },
      {
       "mistake": "Flip and change the sign: the product must be −1.",
       "lesson": 3
      },
      {
       "mistake": "You changed the sign but did not flip it. 2 · (−2) = −4, not −1.",
       "lesson": 3
      }
     ],
     "worked_answer": "Perpendicular slopes multiply to −1. 2 · m = −1 gives m = −1/2."
    },
    {
     "difficulty": 3,
     "question": "The lines x + y = 3, 2x − y = 0 and kx + y = 4 all pass through one point. Find k.",
     "correct": "2",
     "wrong": [
      "−2",
      "4",
      "1"
     ],
     "wrong_explain": [
      {
       "mistake": "Sign slip: k·1 + 2 = 4 gives k = 2.",
       "lesson": 4
      },
      {
       "mistake": "Find the meeting point of the first two lines first: (1, 2).",
       "lesson": 4
      },
      {
       "mistake": "Check (1, 2) in the third line: k + 2 must be 4.",
       "lesson": 4
      }
     ],
     "worked_answer": "The first two meet at x = 1, y = 2. Put that in the third: k + 2 = 4, so k = 2. (Class 12 shortcut: the 3×3 determinant of the coefficients M{1,1,−3;2,−1,0;k,1,−4} must be 0.)"
    }
   ],
   "homework": [
    {
     "question": "Find the equation of the line with slope 3 through (1, 2).",
     "answer": "y − 2 = 3(x − 1), so y = 3x − 1."
    },
    {
     "question": "Find where x − 2y + 1 = 0 and 3x + y − 11 = 0 meet.",
     "answer": "From the first, x = 2y − 1. Then 3(2y − 1) + y = 11, so y = 2 and x = 3: the point (3, 2)."
    }
   ]
  },
  {
   "id": "types",
   "level": "c12",
   "name": "Order and types of matrices",
   "lessons": [
    {
     "title": "What a matrix is: order and elements",
     "explain": "A matrix is numbers in rows (across) and columns (down). Its order is rows × columns, written as a pair. The number of elements is rows times columns, which is a single number.",
     "example": "Find the order and the number of elements of M{2,0,1,5;3,7,4,6}.",
     "steps": [
      "Rows (across): 2.",
      "Columns (down): 4.",
      "Order: 2 × 4. Rows always come first.",
      "Number of elements: 2 × 4 = 8.",
      "8 is the number of elements, not the order."
     ],
     "my_video_url": ""
    },
    {
     "title": "Types of matrices, and counting orders",
     "explain": "Diagonal: square, and every entry off the main diagonal is 0. Upper triangular: zeros below the diagonal. Lower triangular: zeros above it. Order is always rows × columns, so 2 × 4 and 4 × 2 are different orders.",
     "example": "M{3,0;0,7} is diagonal and M{3,2;0,7} is upper triangular. How many orders can a matrix with 8 elements have?",
     "steps": [
      "We need rows × columns = 8.",
      "List every pair: 1 × 8, 2 × 4, 4 × 2, 8 × 1.",
      "2 × 4 and 4 × 2 both count, because rows come first.",
      "So there are 4 possible orders."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "What is the order of M{1,2,3;4,5,6}?",
     "correct": "2 × 3",
     "wrong": [
      "3 × 2",
      "6",
      "2 × 2"
     ],
     "wrong_explain": [
      {
       "mistake": "You wrote columns × rows. Order is always rows first.",
       "lesson": 2
      },
      {
       "mistake": "6 is the number of elements, not the order.",
       "lesson": 1
      },
      {
       "mistake": "Count the columns again: there are 3.",
       "lesson": 1
      }
     ],
     "worked_answer": "Order is rows × columns. There are 2 rows and 3 columns, so the order is 2 × 3."
    },
    {
     "difficulty": 2,
     "question": "Which of these is a diagonal matrix?",
     "correct": "M{3,0;0,5}",
     "wrong": [
      "M{3,4;0,5}",
      "M{0,3;5,0}",
      "M{1,1;1,1}"
     ],
     "wrong_explain": [
      {
       "mistake": "That is upper triangular: the 4 above the diagonal is not zero.",
       "lesson": 2
      },
      {
       "mistake": "Its non-zero entries sit off the main diagonal, the opposite of diagonal.",
       "lesson": 2
      },
      {
       "mistake": "Off-diagonal entries must be 0, and here they are 1.",
       "lesson": 2
      }
     ],
     "worked_answer": "A diagonal matrix is square and every entry off the main diagonal is 0. Only the first one fits."
    },
    {
     "difficulty": 3,
     "question": "A matrix has 12 elements. How many different orders can it have?",
     "correct": "6",
     "wrong": [
      "3",
      "4",
      "12"
     ],
     "wrong_explain": [
      {
       "mistake": "You counted 1×12, 2×6, 3×4 but forgot that 12×1, 6×2 and 4×3 are different orders too.",
       "lesson": 2
      },
      {
       "mistake": "List every pair m × n with m·n = 12, in both directions.",
       "lesson": 2
      },
      {
       "mistake": "12 is the number of elements, not the number of orders.",
       "lesson": 1
      }
     ],
     "worked_answer": "Orders are m × n with m·n = 12: 1×12, 12×1, 2×6, 6×2, 3×4, 4×3. That makes 6."
    }
   ],
   "homework": [
    {
     "question": "Write the order and number of elements of a matrix with 3 rows and 5 columns.",
     "answer": "3 × 5, with 15 elements."
    },
    {
     "question": "Build the 2 × 2 matrix with a_ij = i + 2j.",
     "answer": "M{3,5;4,6}"
    }
   ]
  },
  {
   "id": "add",
   "level": "c12",
   "name": "Adding, subtracting, scalar multiples",
   "lessons": [
    {
     "title": "Basic operations",
     "explain": "You can add or subtract two matrices only when they have the same order. You can multiply any matrix by a number.",
     "example": "Can you add M{1,2;3,4} and M{1,2,3;4,5,6}?",
     "steps": [
      "The first is 2 × 2.",
      "The second is 2 × 3.",
      "The orders are different, so the sum is not defined."
     ],
     "my_video_url": ""
    },
    {
     "title": "Multiplying by a number (scalar)",
     "explain": "kA means multiply every entry of A by k. To undo 2X, divide every entry by 2.",
     "example": "A = M{1,-2;0,3}. Find 4A. Then solve 3X = M{6,3;0,9}.",
     "steps": [
      "4A: multiply every entry by 4.",
      "4A = M{4,-8;0,12}. Do not skip any entry.",
      "For 3X = M{6,3;0,9}, divide every entry by 3.",
      "X = M{2,1;0,3}."
     ],
     "my_video_url": ""
    },
    {
     "title": "Addition and subtraction",
     "explain": "Add or subtract matching entries. To solve X + A = B, move A across: X = B − A.",
     "example": "Find M{2,1;0,3} + M{1,4;5,2}. Then solve X + M{1,1;1,1} = M{4,2;3,5}.",
     "steps": [
      "Add matching entries: 2 + 1, 1 + 4, 0 + 5, 3 + 2.",
      "The sum is M{3,5;5,5}.",
      "X = M{4,2;3,5} − M{1,1;1,1}.",
      "X = M{3,1;2,4}. Check: X + M{1,1;1,1} gives back M{4,2;3,5}. ✓"
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find M{1,2;3,4} + M{5,6;7,8}.",
     "correct": "M{6,8;10,12}",
     "wrong": [
      "M{5,12;21,32}",
      "M{19,22;43,50}",
      "M{4,4;4,4}"
     ],
     "wrong_explain": [
      {
       "mistake": "You multiplied matching entries. Addition just adds them.",
       "lesson": 3
      },
      {
       "mistake": "You did matrix multiplication. The question asks for a sum.",
       "lesson": 3
      },
      {
       "mistake": "You subtracted (B − A). Addition adds matching entries.",
       "lesson": 3
      }
     ],
     "worked_answer": "Add entry by entry: 1+5, 2+6, 3+7, 4+8."
    },
    {
     "difficulty": 2,
     "question": "If A = M{2,-1;0,4}, find 3A.",
     "correct": "M{6,-3;0,12}",
     "wrong": [
      "M{6,-1;0,4}",
      "M{5,2;3,7}",
      "M{6,-3;0,4}"
     ],
     "wrong_explain": [
      {
       "mistake": "Only the first entry was multiplied. Multiply every entry by 3.",
       "lesson": 2
      },
      {
       "mistake": "You added 3 to each entry. 3A means multiply each entry by 3.",
       "lesson": 2
      },
      {
       "mistake": "You skipped the last entry: 3·4 = 12.",
       "lesson": 2
      }
     ],
     "worked_answer": "A scalar multiplies every entry: 3·2, 3·(−1), 3·0, 3·4."
    },
    {
     "difficulty": 3,
     "question": "Solve 2X + A = B, where A = M{1,3;2,0} and B = M{5,7;4,6}.",
     "correct": "M{2,2;1,3}",
     "wrong": [
      "M{4,4;2,6}",
      "M{3,5;3,3}",
      "M{-2,-2;-1,-3}"
     ],
     "wrong_explain": [
      {
       "mistake": "You found B − A but forgot to divide by 2. That is 2X, not X.",
       "lesson": 2
      },
      {
       "mistake": "You added A instead of moving it across. 2X = B − A.",
       "lesson": 3
      },
      {
       "mistake": "Sign slip: moving A across gives B − A, not A − B.",
       "lesson": 3
      }
     ],
     "worked_answer": "2X = B − A = M{4,4;2,6}, then divide every entry by 2."
    }
   ],
   "homework": [
    {
     "question": "A = M{2,1;0,3}, B = M{1,-1;4,2}. Find 2A − B.",
     "answer": "M{3,3;-4,4}"
    },
    {
     "question": "Find x and y if M{x+y,2;5,x−y} = M{6,2;5,2}.",
     "answer": "x + y = 6 and x − y = 2, so x = 4, y = 2."
    }
   ]
  },
  {
   "id": "trans",
   "level": "c12",
   "name": "Transpose, symmetric and skew-symmetric",
   "lessons": [
    {
     "title": "Transpose and symmetric matrices",
     "explain": "The transpose Aᵀ turns row 1 into column 1, row 2 into column 2, and so on. A 2 × 3 matrix becomes 3 × 2. A is symmetric when Aᵀ = A.",
     "example": "Find the transpose of A = M{7,8,9;1,2,3}.",
     "steps": [
      "Row 1 is 7, 8, 9. It becomes column 1.",
      "Row 2 is 1, 2, 3. It becomes column 2.",
      "Aᵀ = M{7,1;8,2;9,3}, a 3 × 2 matrix.",
      "Example of symmetric: M{1,5;5,2}, because its transpose is the same."
     ],
     "my_video_url": ""
    },
    {
     "title": "Skew-symmetric matrices",
     "explain": "A is skew-symmetric when Aᵀ = −A. Each entry is minus its mirror entry (a_ij = −a_ji), and the diagonal is all 0.",
     "example": "M{0,p,-4;2,0,q;r,5,0} is skew-symmetric. Find p + q + r.",
     "steps": [
      "p sits at row 1, column 2. Its mirror (row 2, column 1) is 2, so p = −2.",
      "q sits at row 2, column 3. Its mirror is 5, so q = −5.",
      "r sits at row 3, column 1. Its mirror is −4, so r = 4.",
      "p + q + r = −2 − 5 + 4 = −3."
     ],
     "my_video_url": ""
    },
    {
     "title": "A + Aᵀ and A − Aᵀ",
     "explain": "For any square A, A + Aᵀ is always symmetric and A − Aᵀ is always skew-symmetric.",
     "example": "A = M{1,4;2,3}. Find A + Aᵀ and A − Aᵀ.",
     "steps": [
      "Aᵀ = M{1,2;4,3}.",
      "A + Aᵀ = M{2,6;6,6}. It equals its own transpose, so it is symmetric.",
      "A − Aᵀ = M{0,2;-2,0}. It is minus its own transpose, so it is skew-symmetric.",
      "A − Aᵀ is the zero matrix only when A is symmetric."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find the transpose of M{1,2,3;4,5,6}.",
     "correct": "M{1,4;2,5;3,6}",
     "wrong": [
      "M{1,2,3;4,5,6}",
      "M{3,2,1;6,5,4}",
      "M{4,1;5,2;6,3}"
     ],
     "wrong_explain": [
      {
       "mistake": "The transpose swaps rows and columns, so a 2×3 becomes 3×2.",
       "lesson": 1
      },
      {
       "mistake": "You reversed each row. Transpose turns rows into columns.",
       "lesson": 1
      },
      {
       "mistake": "Columns are in the wrong order: row 1 must become column 1.",
       "lesson": 1
      }
     ],
     "worked_answer": "Rows become columns: row 1 (1, 2, 3) becomes column 1."
    },
    {
     "difficulty": 2,
     "question": "A = M{0,a,3;2,0,b;c,−1,0} is skew-symmetric. Find a + b + c.",
     "correct": "−4",
     "wrong": [
      "4",
      "0",
      "−2"
     ],
     "wrong_explain": [
      {
       "mistake": "You used the symmetric rule a_ij = a_ji. Skew-symmetric needs a sign change.",
       "lesson": 2
      },
      {
       "mistake": "Pair each letter with its mirror entry and flip the sign.",
       "lesson": 2
      },
      {
       "mistake": "Only a was right. Check b against −1 and c against 3.",
       "lesson": 2
      }
     ],
     "worked_answer": "Skew-symmetric means a_ij = −a_ji. So a = −2, b = −(−1) = 1, c = −3, giving −4."
    },
    {
     "difficulty": 3,
     "question": "For any square matrix A, the matrix A + Aᵀ is always…",
     "correct": "symmetric",
     "wrong": [
      "skew-symmetric",
      "the identity",
      "the zero matrix"
     ],
     "wrong_explain": [
      {
       "mistake": "That is A − Aᵀ. A + Aᵀ stays the same when transposed.",
       "lesson": 3
      },
      {
       "mistake": "Try A = M{1,2;5,3}: A + Aᵀ = M{2,7;7,6}, not I.",
       "lesson": 3
      },
      {
       "mistake": "Only A − Aᵀ can be zero (when A is symmetric).",
       "lesson": 3
      }
     ],
     "worked_answer": "(A + Aᵀ)ᵀ = Aᵀ + A, which is the same matrix, so it is symmetric. (A − Aᵀ is the skew-symmetric one.)"
    }
   ],
   "homework": [
    {
     "question": "Write A = M{3,5;1,-1} as a symmetric matrix plus a skew-symmetric matrix.",
     "answer": "P = (A + Aᵀ)/2 = M{3,3;3,-1}, Q = (A − Aᵀ)/2 = M{0,2;-2,0}, and A = P + Q."
    },
    {
     "question": "Show that every diagonal entry of a skew-symmetric matrix is 0.",
     "answer": "a_ii = −a_ii means 2a_ii = 0, so a_ii = 0."
    }
   ]
  },
  {
   "id": "mult",
   "level": "c12",
   "name": "Matrix multiplication",
   "lessons": [
    {
     "title": "Matrix multiplication",
     "explain": "(m × n)(n × p) gives m × p: the inner numbers must match and the answer uses the outer numbers. Each entry is a row of the first times a column of the second, added up. A³ means A·A·A, not cubing the entries and not 3A.",
     "example": "Find M{1,2;0,3}·M{4,1;2,5}.",
     "steps": [
      "Row 1 × column 1: 1·4 + 2·2 = 8.",
      "Row 1 × column 2: 1·1 + 2·5 = 11.",
      "Row 2 × column 1: 0·4 + 3·2 = 6.",
      "Row 2 × column 2: 0·1 + 3·5 = 15.",
      "Answer: M{8,11;6,15}. For orders: 3 × 2 times 2 × 5 gives 3 × 5."
     ],
     "my_video_url": ""
    },
    {
     "title": "Multiplication and its rules (AB ≠ BA)",
     "explain": "Order matters. In general AB and BA are different, so keep the matrices in the order the question gives.",
     "example": "A = M{1,2;0,3} and B = M{4,1;2,5}. Compare AB and BA.",
     "steps": [
      "AB = M{8,11;6,15} (worked out in lesson 1).",
      "BA row 1: 4·1 + 1·0 = 4 and 4·2 + 1·3 = 11.",
      "BA row 2: 2·1 + 5·0 = 2 and 2·2 + 5·3 = 19.",
      "BA = M{4,11;2,19}, which is not AB."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "A is 2 × 3 and B is 3 × 4. What is the order of AB?",
     "correct": "2 × 4",
     "wrong": [
      "3 × 3",
      "4 × 2",
      "AB is not defined"
     ],
     "wrong_explain": [
      {
       "mistake": "The inner numbers must match. The answer uses the outer numbers.",
       "lesson": 1
      },
      {
       "mistake": "Rows come from A, columns from B: 2 × 4.",
       "lesson": 1
      },
      {
       "mistake": "3 = 3 on the inside, so AB is defined.",
       "lesson": 1
      }
     ],
     "worked_answer": "Inner numbers (3 and 3) match, so AB exists. The outer numbers give the order: 2 × 4."
    },
    {
     "difficulty": 2,
     "question": "Find M{1,2;3,4}·M{2,0;1,3}.",
     "correct": "M{4,6;10,12}",
     "wrong": [
      "M{2,0;3,12}",
      "M{2,4;10,14}",
      "M{3,2;4,7}"
     ],
     "wrong_explain": [
      {
       "mistake": "You multiplied matching entries. Use row × column.",
       "lesson": 1
      },
      {
       "mistake": "That is BA. Order matters: AB ≠ BA in general.",
       "lesson": 2
      },
      {
       "mistake": "You added. Multiplication uses row × column sums.",
       "lesson": 1
      }
     ],
     "worked_answer": "Row × column: (1·2 + 2·1, 1·0 + 2·3; 3·2 + 4·1, 3·0 + 4·3) = M{4,6;10,12}."
    },
    {
     "difficulty": 3,
     "question": "If A = M{1,1;0,1}, find A³.",
     "correct": "M{1,3;0,1}",
     "wrong": [
      "M{1,1;0,1}",
      "M{3,3;0,3}",
      "M{1,2;0,1}"
     ],
     "wrong_explain": [
      {
       "mistake": "Cubing each entry is not A³. Multiply A·A·A.",
       "lesson": 1
      },
      {
       "mistake": "A³ is not 3A. Multiply the matrix by itself.",
       "lesson": 1
      },
      {
       "mistake": "That is A². Multiply by A once more.",
       "lesson": 1
      }
     ],
     "worked_answer": "A² = M{1,2;0,1}, then A³ = A²·A = M{1,3;0,1}."
    }
   ],
   "homework": [
    {
     "question": "Find M{1,0,2;0,1,1}·M{1;2;3}.",
     "answer": "M{7;5}"
    },
    {
     "question": "A = M{0,1;0,0}. Find A². What does it show?",
     "answer": "A² = M{0,0;0,0}. A product can be zero even when the matrix itself isn't."
    }
   ]
  },
  {
   "id": "det",
   "level": "c12",
   "name": "Determinants",
   "lessons": [
    {
     "title": "Determinant of a 2×2",
     "explain": "det M{a,b;c,d} = ad − bc. Multiply the main diagonal, multiply the other diagonal, then subtract.",
     "example": "Find det M{5,3;2,4}.",
     "steps": [
      "Main diagonal: 5·4 = 20.",
      "Other diagonal: 3·2 = 6.",
      "Subtract: 20 − 6 = 14.",
      "Always main diagonal minus other diagonal, never plus."
     ],
     "my_video_url": ""
    },
    {
     "title": "Determinant of a 3×3, and det(kA)",
     "explain": "Expand along row 1 with signs + − +. Each entry times the 2×2 determinant left when you cover its row and column. For an n × n matrix, det(kA) = kⁿ·det A.",
     "example": "Find det M{2,1,3;0,1,4;1,0,2}. Then, if a 3 × 3 matrix has det A = 2, find det(3A).",
     "steps": [
      "+2 × det M{1,4;0,2} = 2 × (2 − 0) = 4.",
      "−1 × det M{0,4;1,2} = −1 × (0 − 4) = +4.",
      "+3 × det M{0,1;1,0} = 3 × (0 − 1) = −3.",
      "Total: 4 + 4 − 3 = 5.",
      "det(3A) = 3³ × 2 = 27 × 2 = 54. Every one of the 3 rows is tripled."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find det M{3,5;2,4}.",
     "correct": "2",
     "wrong": [
      "22",
      "−2",
      "14"
     ],
     "wrong_explain": [
      {
       "mistake": "You added the products. The rule is ad − bc.",
       "lesson": 1
      },
      {
       "mistake": "You did bc − ad. It is ad − bc.",
       "lesson": 1
      },
      {
       "mistake": "Multiply diagonals: 3·4 and 5·2, then subtract.",
       "lesson": 1
      }
     ],
     "worked_answer": "ad − bc = 3·4 − 5·2 = 12 − 10 = 2."
    },
    {
     "difficulty": 2,
     "question": "Find det M{1,2,3;0,4,5;1,0,6}.",
     "correct": "22",
     "wrong": [
      "2",
      "46",
      "−22"
     ],
     "wrong_explain": [
      {
       "mistake": "The middle term needs a minus sign. Signs go + − +.",
       "lesson": 2
      },
      {
       "mistake": "You dropped the signs inside the 2×2 minors.",
       "lesson": 2
      },
      {
       "mistake": "Overall sign slip. Recheck the + − + pattern.",
       "lesson": 2
      }
     ],
     "worked_answer": "Expand along row 1 with signs + − +: 1(24 − 0) − 2(0 − 5) + 3(0 − 4) = 24 + 10 − 12 = 22."
    },
    {
     "difficulty": 3,
     "question": "A is 3 × 3 and det A = 4. Find det(2A).",
     "correct": "32",
     "wrong": [
      "8",
      "16",
      "64"
     ],
     "wrong_explain": [
      {
       "mistake": "2A doubles every row, not just one. Use 2ⁿ with n = 3.",
       "lesson": 2
      },
      {
       "mistake": "You used 2². A 3×3 matrix gives 2³.",
       "lesson": 2
      },
      {
       "mistake": "2³·4 = 32, not 4³.",
       "lesson": 2
      }
     ],
     "worked_answer": "Each of the 3 rows is doubled, so det(2A) = 2³·det A = 8·4 = 32."
    }
   ],
   "homework": [
    {
     "question": "Find det M{2,−1;3,4}.",
     "answer": "2·4 − (−1)·3 = 11"
    },
    {
     "question": "Find det M{2,0,1;1,3,2;1,1,1}.",
     "answer": "2(3 − 2) − 0 + 1(1 − 3) = 0, so this matrix has no inverse."
    }
   ]
  },
  {
   "id": "inv",
   "level": "c12",
   "name": "Adjoint and inverse",
   "lessons": [
    {
     "title": "Inverse of a 2×2",
     "explain": "For A = M{a,b;c,d}: swap a and d, change the signs of b and c, then divide by det = ad − bc. If det = 0 there is no inverse. A zero entry alone does not stop an inverse.",
     "example": "Find the inverse of M{4,3;2,2}. Then find k so that M{k,4;2,8} has no inverse.",
     "steps": [
      "det = 4·2 − 3·2 = 2.",
      "Swap and change signs: M{2,-3;-2,4} (this is the adjoint).",
      "Divide by 2: A⁻¹ = ½ × M{2,-3;-2,4}.",
      "For M{k,4;2,8}: det = 8k − 8. Set it to 0: k = 1."
     ],
     "my_video_url": ""
    },
    {
     "title": "3×3: minors, cofactors, adjoint",
     "explain": "Cofactor C_ij = (−1)^(i+j) × minor. adj A is the transpose of the cofactor matrix. A·adj A = |A|·I, and for an n × n matrix |adj A| = |A|ⁿ⁻¹.",
     "example": "A is 3 × 3 and |A| = 3. Find |adj A|.",
     "steps": [
      "n = 3, so the power is n − 1 = 2.",
      "|adj A| = 3² = 9.",
      "Not 3³ = 27: the power is n − 1, not n.",
      "adj A is a different matrix from A, so |adj A| is usually not |A|."
     ],
     "my_video_url": ""
    },
    {
     "title": "Inverse of a matrix",
     "explain": "A⁻¹ = adj A ÷ |A|. Its determinant is |A⁻¹| = 1/|A|, which is different from |adj A|.",
     "example": "A is 3 × 3 and |A| = 4. Find |A⁻¹| and |adj A|.",
     "steps": [
      "|A⁻¹| = 1/|A| = 1/4.",
      "|adj A| = |A|ⁿ⁻¹ = 4² = 16.",
      "Read which one the question asks for: they are different."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find the inverse of M{4,7;2,6}.",
     "correct": "(1/10)M{6,-7;-2,4}",
     "wrong": [
      "(1/10)M{4,-7;-2,6}",
      "(1/10)M{6,7;2,4}",
      "M{6,-7;-2,4}"
     ],
     "wrong_explain": [
      {
       "mistake": "You changed signs but did not swap 4 and 6.",
       "lesson": 1
      },
      {
       "mistake": "You swapped the diagonal but forgot to change the signs of 7 and 2.",
       "lesson": 1
      },
      {
       "mistake": "That is the adjoint. Divide it by det = 10.",
       "lesson": 1
      }
     ],
     "worked_answer": "det = 24 − 14 = 10. Swap the diagonal, change the signs of the other two, divide by 10."
    },
    {
     "difficulty": 2,
     "question": "For which k does M{k,2;3,6} have no inverse?",
     "correct": "k = 1",
     "wrong": [
      "k = −1",
      "k = 3",
      "k = 0"
     ],
     "wrong_explain": [
      {
       "mistake": "You used ad + bc. The determinant is ad − bc.",
       "lesson": 1
      },
      {
       "mistake": "Set the determinant 6k − 6 to zero and solve.",
       "lesson": 1
      },
      {
       "mistake": "A zero entry does not stop an inverse. det must be 0.",
       "lesson": 1
      }
     ],
     "worked_answer": "No inverse when det = 0: 6k − 6 = 0, so k = 1."
    },
    {
     "difficulty": 3,
     "question": "A is 3 × 3 and |A| = 5. Find |adj A|.",
     "correct": "25",
     "wrong": [
      "5",
      "125",
      "1/5"
     ],
     "wrong_explain": [
      {
       "mistake": "adj A is not A. Use |adj A| = |A|ⁿ⁻¹.",
       "lesson": 2
      },
      {
       "mistake": "The power is n − 1 = 2, not n = 3.",
       "lesson": 2
      },
      {
       "mistake": "That is |A⁻¹|. The question asks for |adj A|.",
       "lesson": 3
      }
     ],
     "worked_answer": "|adj A| = |A|ⁿ⁻¹ = 5² = 25."
    }
   ],
   "homework": [
    {
     "question": "Find the inverse of M{2,1;5,3}.",
     "answer": "det = 1, so A⁻¹ = M{3,-1;-5,2}"
    },
    {
     "question": "Find adj M{1,2;3,4}.",
     "answer": "M{4,-2;-3,1}"
    }
   ]
  },
  {
   "id": "rank",
   "level": "eng",
   "name": "Row operations and rank",
   "lessons": [
    {
     "title": "Elementary row operations",
     "explain": "Three moves are allowed: swap two rows, multiply a row by a non-zero number, and add a multiple of one row to another. They do not change the rank.",
     "example": "Reduce M{2,4;1,3}.",
     "steps": [
      "Swap R1 and R2: M{1,3;2,4}.",
      "R2 → R2 − 2R1: M{1,3;0,-2}.",
      "Both rows are non-zero, so the rank is 2."
     ],
     "my_video_url": ""
    },
    {
     "title": "Rank from echelon form",
     "explain": "Reduce to a staircase (echelon) shape. The rank is the number of non-zero rows. It can't be more than the number of rows or columns, and it is 0 only for the zero matrix.",
     "example": "Find the rank of M{1,3;2,6}.",
     "steps": [
      "Row 2 is 2 × row 1.",
      "R2 → R2 − 2R1: M{1,3;0,0}.",
      "One non-zero row is left.",
      "Rank = 1, not 2 (the number of rows)."
     ],
     "my_video_url": ""
    },
    {
     "title": "Spotting dependent rows",
     "explain": "A row that is a multiple of another, or a sum of others, adds nothing to the rank. Look for sums, not only multiples.",
     "example": "Find the rank of M{1,2,1;0,1,1;1,3,2}.",
     "steps": [
      "R3 = R1 + R2, because 1 + 0 = 1, 2 + 1 = 3 and 1 + 1 = 2.",
      "R3 → R3 − R1 − R2 gives a zero row.",
      "R1 and R2 are not multiples of each other.",
      "So the rank is 2."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find the rank of M{1,2;2,4}.",
     "correct": "1",
     "wrong": [
      "2",
      "0",
      "4"
     ],
     "wrong_explain": [
      {
       "mistake": "Rank is not the number of rows. Row-reduce first: row 2 is 2 × row 1.",
       "lesson": 2
      },
      {
       "mistake": "Rank is 0 only for the zero matrix.",
       "lesson": 2
      },
      {
       "mistake": "Rank can't be more than the number of rows or columns.",
       "lesson": 2
      }
     ],
     "worked_answer": "R2 − 2R1 gives a zero row, leaving one non-zero row. Rank = 1."
    },
    {
     "difficulty": 2,
     "question": "Find the rank of M{1,2,3;2,4,6;1,1,1}.",
     "correct": "2",
     "wrong": [
      "3",
      "1",
      "0"
     ],
     "wrong_explain": [
      {
       "mistake": "Row 2 is 2 × row 1, so they are not independent. Reduce to echelon form first.",
       "lesson": 3
      },
      {
       "mistake": "Row 3 is not a multiple of row 1, so it adds a second independent row.",
       "lesson": 3
      },
      {
       "mistake": "Only the zero matrix has rank 0.",
       "lesson": 2
      }
     ],
     "worked_answer": "R2 − 2R1 = 0, R3 − R1 = (0, −1, −2). Two non-zero rows remain, so rank = 2."
    },
    {
     "difficulty": 3,
     "question": "Find the rank of M{1,1,1,1;1,2,3,4;2,3,4,5}.",
     "correct": "2",
     "wrong": [
      "3",
      "4",
      "1"
     ],
     "wrong_explain": [
      {
       "mistake": "No row is a plain multiple of another, but R3 = R1 + R2. Look for sums too.",
       "lesson": 3
      },
      {
       "mistake": "Rank can't exceed the number of rows (3).",
       "lesson": 2
      },
      {
       "mistake": "R2 is not a multiple of R1, so the rank is at least 2.",
       "lesson": 3
      }
     ],
     "worked_answer": "R3 = R1 + R2, so after R3 − R1 − R2 it is a zero row. Two independent rows: rank = 2."
    }
   ],
   "homework": [
    {
     "question": "Find the rank of M{1,2,1;2,4,2;3,6,3}.",
     "answer": "Every row is a multiple of row 1, so rank = 1."
    },
    {
     "question": "Find the rank of M{1,0,2;0,1,3;1,1,5}.",
     "answer": "R3 = R1 + R2, so rank = 2."
    }
   ]
  },
  {
   "id": "gauss",
   "level": "eng",
   "name": "Gauss-Jordan elimination",
   "lessons": [
    {
     "title": "Elementary row operations",
     "explain": "Allowed: swap two rows, multiply a row by a non-zero number, add a multiple of one row to another. Not allowed: multiply a row by 0, or add a number to every entry of a row.",
     "example": "Which moves are allowed on the rows of an augmented matrix?",
     "steps": [
      "R1 ↔ R2 (swap): allowed, it just reorders the equations.",
      "R2 → 5R2: allowed, because 5 is not 0.",
      "R3 → R3 − 2R1: allowed, this is the main elimination step.",
      "R2 → 0·R2: not allowed, it throws an equation away."
     ],
     "my_video_url": ""
    },
    {
     "title": "Solving with matrix rows",
     "explain": "Write the system as an augmented matrix, clear the entry below the first pivot, solve the bottom row, then go back up. Check the answer in every equation.",
     "example": "Solve x + 3y = 7 and 2x + y = 4.",
     "steps": [
      "Augmented rows: [1 3 | 7] and [2 1 | 4].",
      "R2 → R2 − 2R1: [0 −5 | −10], so y = 2.",
      "Row 1: x + 3·2 = 7, so x = 1.",
      "Check row 2: 2·1 + 2 = 4. ✓"
     ],
     "my_video_url": ""
    },
    {
     "title": "Gauss-Jordan example",
     "explain": "With three equations, use row 1 to clear x from the others. Look for a pair of rows whose difference clears two letters at once.",
     "example": "Solve x + y + z = 6, x − y + z = 2 and 2x + y − z = 1.",
     "steps": [
      "R1 − R2: 2y = 4, so y = 2.",
      "Put y = 2 in R1: x + z = 4. In R3: 2x − z = −1.",
      "Add these two: 3x = 3, so x = 1, and z = 3.",
      "Check all three: 1 + 2 + 3 = 6 ✓, 1 − 2 + 3 = 2 ✓, 2 + 2 − 3 = 1 ✓."
     ],
     "my_video_url": ""
    },
    {
     "title": "Row-echelon form and solutions",
     "explain": "In echelon form each row starts further right than the one above. Solve from the bottom row upwards (back-substitution).",
     "example": "Solve [1 2 1 | 8], [0 1 3 | 11], [0 0 2 | 6].",
     "steps": [
      "Bottom row: 2z = 6, so z = 3.",
      "Middle row: y + 3·3 = 11, so y = 2.",
      "Top row: x + 2·2 + 3 = 8, so x = 1.",
      "Answer: x = 1, y = 2, z = 3."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Which of these is NOT an elementary row operation?",
     "correct": "Multiply a row by 0",
     "wrong": [
      "Swap two rows",
      "Multiply a row by a non-zero number",
      "Add a multiple of one row to another"
     ],
     "wrong_explain": [
      {
       "mistake": "Swapping two rows is allowed. It just changes the order of the equations.",
       "lesson": 1
      },
      {
       "mistake": "Scaling by a non-zero number is allowed. Only scaling by 0 is not.",
       "lesson": 1
      },
      {
       "mistake": "Adding a multiple of one row to another is the main tool of elimination.",
       "lesson": 1
      }
     ],
     "worked_answer": "Multiplying a row by 0 wipes out information, so it is not allowed. The other three are the three elementary row operations."
    },
    {
     "difficulty": 2,
     "question": "Solve by row reduction: x + 2y = 5, 3x + 4y = 11.",
     "correct": "x = 1, y = 2",
     "wrong": [
      "x = 2, y = 1",
      "x = −1, y = 3",
      "x = 3, y = 1"
     ],
     "wrong_explain": [
      {
       "mistake": "Swapped. Check 3x + 4y = 11: 6 + 4 = 10.",
       "lesson": 2
      },
      {
       "mistake": "Check the second row: 3·(−1) + 4·3 = 9, not 11.",
       "lesson": 2
      },
      {
       "mistake": "Check the first row: 3 + 2 = 5 works, but 9 + 4 = 13, not 11.",
       "lesson": 2
      }
     ],
     "worked_answer": "R2 − 3R1 gives −2y = −4, so y = 2. Back-substitute: x = 5 − 4 = 1."
    },
    {
     "difficulty": 3,
     "question": "Solve x + y + z = 6, x + 2y + 3z = 14, 2x + y + z = 7.",
     "correct": "(1, 2, 3)",
     "wrong": [
      "(3, 2, 1)",
      "(1, 3, 2)",
      "(2, 1, 3)"
     ],
     "wrong_explain": [
      {
       "mistake": "Reversed. Check the second equation: 3 + 4 + 3 = 10, not 14.",
       "lesson": 3
      },
      {
       "mistake": "y and z are swapped. 1 + 6 + 6 = 13, not 14.",
       "lesson": 3
      },
      {
       "mistake": "Subtract R1 from R3 first: that gives x = 1 straight away.",
       "lesson": 3
      }
     ],
     "worked_answer": "R3 − R1 gives x = 1. Then y + z = 5 and 2y + 3z = 13, so z = 3 and y = 2."
    }
   ],
   "homework": [
    {
     "question": "Use Gauss-Jordan to solve x + y = 4, 2x − y = 2.",
     "answer": "R2 − 2R1: −3y = −6, y = 2. Then x = 2."
    },
    {
     "question": "Reduce M{1,2,1,4;2,4,3,9;1,2,2,5} (an augmented matrix) to reduced row-echelon form. How many solutions?",
     "answer": "RREF is M{1,2,0,3;0,0,1,1;0,0,0,0}. y is free, so infinitely many solutions: x = 3 − 2y, z = 1."
    }
   ]
  },
  {
   "id": "sys",
   "level": "eng",
   "name": "Consistency of linear systems",
   "lessons": [
    {
     "title": "Consistent vs inconsistent",
     "explain": "With n unknowns: if ρ(A) ≠ ρ([A|B]) there is no solution. If ρ(A) = ρ([A|B]) = n there is exactly one. If ρ(A) = ρ([A|B]) < n there are infinitely many.",
     "example": "3 unknowns. Case 1: ρ(A) = 2, ρ([A|B]) = 2. Case 2: ρ(A) = 2, ρ([A|B]) = 3.",
     "steps": [
      "Case 1: the ranks are equal, so the system is consistent.",
      "Case 1: the rank 2 is less than 3 unknowns, so infinitely many solutions.",
      "Case 2: the ranks differ, so no solution (inconsistent)."
     ],
     "my_video_url": ""
    },
    {
     "title": "Worked example 1",
     "explain": "Reduce the augmented matrix and look at the last row. It decides everything.",
     "example": "x + y + z = 3, x + 2y + 3z = 4, x + 3y + λz = μ. When is there no solution?",
     "steps": [
      "R2 − R1: [0 1 2 | 1]. R3 − R1: [0 2 λ−1 | μ−3].",
      "R3 − 2R2: [0 0 λ−5 | μ−5].",
      "λ ≠ 5: the last row gives one z, so exactly one solution.",
      "λ = 5 and μ ≠ 5: the last row says 0 = μ − 5 ≠ 0, so no solution.",
      "λ = 5 and μ = 5: the last row is 0 = 0, so infinitely many."
     ],
     "my_video_url": ""
    },
    {
     "title": "Worked example 2",
     "explain": "A row that reads 0 = (a non-zero number) means no solution. When the coefficient of z in the last row is not 0, you can always solve for z, whatever the right side is.",
     "example": "Solve x + y = 2 and 2x + 2y = 5.",
     "steps": [
      "R2 → R2 − 2R1: [0 0 | 1].",
      "That row says 0 = 1, which is impossible.",
      "So there is no solution: ρ(A) = 1 but ρ([A|B]) = 2.",
      "Compare with a last row like [0 0 3 | μ]: z = μ/3 for every μ, so one solution."
     ],
     "my_video_url": ""
    },
    {
     "title": "How many solutions?",
     "explain": "A linear system has 0, 1 or infinitely many solutions, never exactly 2 or 3. If two different points work, every point on the line through them works too.",
     "example": "How many solutions does the single equation x + y = 2 have?",
     "steps": [
      "(0, 2) works. (1, 1) works. (2, 0) works.",
      "Any (t, 2 − t) works, for every number t.",
      "So there are infinitely many solutions."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "3 unknowns, ρ(A) = 2 and ρ([A|B]) = 3. The system has…",
     "correct": "no solution",
     "wrong": [
      "infinitely many solutions",
      "exactly one solution",
      "exactly 2 solutions"
     ],
     "wrong_explain": [
      {
       "mistake": "Infinitely many needs ρ(A) = ρ([A|B]) < n. Here the ranks differ.",
       "lesson": 1
      },
      {
       "mistake": "One solution needs ρ(A) = ρ([A|B]) = n = 3.",
       "lesson": 1
      },
      {
       "mistake": "A linear system has 0, 1 or infinitely many solutions, never exactly 2.",
       "lesson": 4
      }
     ],
     "worked_answer": "If ρ(A) ≠ ρ([A|B]) the system is inconsistent: no solution."
    },
    {
     "difficulty": 2,
     "question": "3 unknowns, ρ(A) = ρ([A|B]) = 2. The system has…",
     "correct": "infinitely many solutions",
     "wrong": [
      "exactly one solution",
      "no solution",
      "exactly 3 solutions"
     ],
     "wrong_explain": [
      {
       "mistake": "Exactly one solution needs rank = number of unknowns (3).",
       "lesson": 2
      },
      {
       "mistake": "Ranks are equal, so the system is consistent.",
       "lesson": 1
      },
      {
       "mistake": "A linear system never has exactly 3 solutions.",
       "lesson": 4
      }
     ],
     "worked_answer": "Equal ranks mean consistent. Rank 2 < 3 unknowns leaves 1 free variable: infinitely many solutions."
    },
    {
     "difficulty": 3,
     "question": "x + y + z = 6, x + 2y + 3z = 14, x + 4y + λz = μ. When is there NO solution?",
     "correct": "λ = 7 and μ ≠ 30",
     "wrong": [
      "λ = 7 and μ = 30",
      "λ ≠ 7",
      "μ = 30, any λ"
     ],
     "wrong_explain": [
      {
       "mistake": "With λ = 7 and μ = 30 the last row is 0 = 0: infinitely many solutions.",
       "lesson": 2
      },
      {
       "mistake": "λ ≠ 7 makes ρ(A) = 3 = ρ([A|B]): exactly one solution.",
       "lesson": 2
      },
      {
       "mistake": "If λ ≠ 7 there is one solution whatever μ is.",
       "lesson": 3
      }
     ],
     "worked_answer": "Reduce: y + 2z = 8 and then (λ − 7)z = μ − 30. If λ = 7 the left side is 0, so μ ≠ 30 gives 0 = non-zero: no solution."
    }
   ],
   "homework": [
    {
     "question": "Is x + 2y = 3, 2x + 4y = 7 consistent?",
     "answer": "ρ(A) = 1 but ρ([A|B]) = 2, so it is inconsistent: no solution."
    },
    {
     "question": "Solve x + y + z = 3, 2x − y + z = 2, x + 2y − z = 2.",
     "answer": "det A = 7 ≠ 0, so there is exactly one solution: x = y = z = 1."
    }
   ]
  },
  {
   "id": "eig",
   "level": "eng",
   "name": "Eigenvalues and eigenvectors",
   "lessons": [
    {
     "title": "Solving for eigenvalues",
     "explain": "Eigenvalues solve det(A − λI) = 0. For a diagonal or triangular matrix they are the diagonal entries. The trace is their sum and the determinant is their product, not the eigenvalues themselves.",
     "example": "Find the eigenvalues of M{3,0;0,7}.",
     "steps": [
      "A − λI = M{3−λ,0;0,7−λ}.",
      "det = (3 − λ)(7 − λ) = 0.",
      "So λ = 3 or λ = 7.",
      "Sum 10 is the trace and product 21 is the determinant."
     ],
     "my_video_url": ""
    },
    {
     "title": "Calculating eigenvalues of a 2×2",
     "explain": "For a 2 × 2 matrix: λ² − (trace)λ + det = 0, then factorise.",
     "example": "Find the eigenvalues of M{5,4;1,2}.",
     "steps": [
      "Trace = 5 + 2 = 7. det = 5·2 − 4·1 = 6.",
      "λ² − 7λ + 6 = 0.",
      "Factorise: (λ − 1)(λ − 6) = 0.",
      "λ = 1 or λ = 6. Check: 1 + 6 = 7 and 1 × 6 = 6. ✓"
     ],
     "my_video_url": ""
    },
    {
     "title": "Solving for eigenvectors",
     "explain": "For each λ solve (A − λI)X = 0. Any non-zero answer is an eigenvector. The zero vector never counts.",
     "example": "A = M{5,4;1,2}. Find an eigenvector for λ = 6.",
     "steps": [
      "A − 6I = M{-1,4;1,-4}.",
      "Row 1: −x + 4y = 0, so x = 4y.",
      "Take y = 1: the eigenvector is (4, 1).",
      "Check: A·(4, 1) = (20 + 4, 4 + 2) = (24, 6) = 6 × (4, 1). ✓"
     ],
     "my_video_url": ""
    },
    {
     "title": "2×2 eigenvectors",
     "explain": "Be careful with signs when you turn a row of A − λI into an equation.",
     "example": "A = M{5,4;1,2}. Find an eigenvector for λ = 1.",
     "steps": [
      "A − I = M{4,4;1,1}.",
      "Row 2: x + y = 0, so y = −x.",
      "Take x = 1: the eigenvector is (1, −1).",
      "Check: A·(1, −1) = (5 − 4, 1 − 2) = (1, −1). ✓",
      "Sign reminder: −x + y = 0 means y = x, not y = −x."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find the eigenvalues of M{2,0;0,5}.",
     "correct": "2 and 5",
     "wrong": [
      "7 and 10",
      "0 and 0",
      "2 and 0"
     ],
     "wrong_explain": [
      {
       "mistake": "7 is the trace and 10 the determinant. They are the sum and product of the eigenvalues.",
       "lesson": 1
      },
      {
       "mistake": "Solve det(A − λI) = 0: (2 − λ)(5 − λ) = 0.",
       "lesson": 1
      },
      {
       "mistake": "Solve (2 − λ)(5 − λ) = 0 for both roots.",
       "lesson": 1
      }
     ],
     "worked_answer": "For a diagonal (or triangular) matrix the eigenvalues are the diagonal entries."
    },
    {
     "difficulty": 2,
     "question": "Find the eigenvalues of M{4,1;2,3}.",
     "correct": "2 and 5",
     "wrong": [
      "4 and 3",
      "−2 and −5",
      "7 and 10"
     ],
     "wrong_explain": [
      {
       "mistake": "The diagonal entries are eigenvalues only for triangular matrices.",
       "lesson": 1
      },
      {
       "mistake": "Sign slip when factorising λ² − 7λ + 10.",
       "lesson": 2
      },
      {
       "mistake": "7 and 10 are the trace and determinant, not the eigenvalues.",
       "lesson": 1
      }
     ],
     "worked_answer": "λ² − (trace)λ + det = λ² − 7λ + 10 = (λ − 2)(λ − 5)."
    },
    {
     "difficulty": 3,
     "question": "For A = M{4,1;2,3}, which is an eigenvector for λ = 5?",
     "correct": "(1, 1)",
     "wrong": [
      "(1, −2)",
      "(1, −1)",
      "(0, 0)"
     ],
     "wrong_explain": [
      {
       "mistake": "That one belongs to λ = 2. Use A − 5I.",
       "lesson": 3
      },
      {
       "mistake": "Sign slip: −x + y = 0 means y = x.",
       "lesson": 4
      },
      {
       "mistake": "The zero vector is never an eigenvector.",
       "lesson": 3
      }
     ],
     "worked_answer": "A − 5I = M{−1,1;2,−2}. So −x + y = 0, giving x = y: (1, 1)."
    }
   ],
   "homework": [
    {
     "question": "Find the eigenvalues of M{3,0,0;2,1,0;4,5,6}.",
     "answer": "It is triangular, so they are the diagonal entries: 3, 1, 6."
    },
    {
     "question": "A 2 × 2 matrix has trace 7 and determinant 12. Find its eigenvalues.",
     "answer": "λ² − 7λ + 12 = 0, so λ = 3 and 4."
    }
   ]
  },
  {
   "id": "eigprop",
   "level": "eng",
   "name": "Properties of eigenvalues",
   "lessons": [
    {
     "title": "Properties of eigenvalues",
     "explain": "If λ is an eigenvalue of A: A⁻¹ has 1/λ, A² has λ², kA has kλ, A + kI has λ + k, and any polynomial f(A) has f(λ). Also det(A⁻¹) = 1/det A.",
     "example": "A has eigenvalues 2, 3 and 4. Find the eigenvalues of A⁻¹ and of A² + I.",
     "steps": [
      "A⁻¹: flip each one: 1/2, 1/3, 1/4. Same sign, not negative.",
      "A² + I: apply λ² + 1 to each.",
      "2² + 1 = 5, 3² + 1 = 10, 4² + 1 = 17.",
      "Square first, then add. Don't skip either step."
     ],
     "my_video_url": ""
    },
    {
     "title": "Sum = trace, product = det",
     "explain": "The eigenvalues add up to the trace and multiply to the determinant.",
     "example": "A 3 × 3 matrix has eigenvalues 2, 3 and 5. Find its trace and determinant.",
     "steps": [
      "Trace = 2 + 3 + 5 = 10.",
      "det = 2 × 3 × 5 = 30.",
      "Multiply all of them for the determinant, don't just pick one."
     ],
     "my_video_url": ""
    },
    {
     "title": "Worked question",
     "explain": "For a triangular matrix read the eigenvalues off the diagonal, then apply the property you need.",
     "example": "A = M{1,2,0;0,3,1;0,0,2}. Find the eigenvalues of A² − A.",
     "steps": [
      "A is triangular, so its eigenvalues are 1, 3 and 2.",
      "Apply λ² − λ to each one.",
      "1 − 1 = 0, 9 − 3 = 6, 4 − 2 = 2.",
      "The eigenvalues of A² − A are 0, 6 and 2."
     ],
     "my_video_url": ""
    },
    {
     "title": "A quick trick for 2×2 eigenvalues",
     "explain": "λ² − (trace)λ + det = 0 gives a 2 × 2 matrix's eigenvalues in one line.",
     "example": "Find the eigenvalues of M{2,1;1,2}.",
     "steps": [
      "Trace = 4, det = 4 − 1 = 3.",
      "λ² − 4λ + 3 = 0.",
      "(λ − 1)(λ − 3) = 0, so λ = 1 and λ = 3."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "A 3 × 3 matrix has eigenvalues 1, 2 and 4. Find det A.",
     "correct": "8",
     "wrong": [
      "7",
      "4",
      "1/8"
     ],
     "wrong_explain": [
      {
       "mistake": "7 is the sum of the eigenvalues, which equals the trace, not the determinant.",
       "lesson": 2
      },
      {
       "mistake": "Multiply all three eigenvalues, not just pick the largest.",
       "lesson": 2
      },
      {
       "mistake": "1/8 is det(A⁻¹). det A is the product itself.",
       "lesson": 1
      }
     ],
     "worked_answer": "The determinant is the product of the eigenvalues: 1 · 2 · 4 = 8."
    },
    {
     "difficulty": 2,
     "question": "The eigenvalues of A are 2 and 5. What are the eigenvalues of A⁻¹?",
     "correct": "1/2 and 1/5",
     "wrong": [
      "2 and 5",
      "−2 and −5",
      "4 and 25"
     ],
     "wrong_explain": [
      {
       "mistake": "A⁻¹ has the reciprocal eigenvalues, not the same ones.",
       "lesson": 1
      },
      {
       "mistake": "The inverse flips the number (1/λ), it doesn't change its sign.",
       "lesson": 1
      },
      {
       "mistake": "4 and 25 are the eigenvalues of A², not A⁻¹.",
       "lesson": 1
      }
     ],
     "worked_answer": "If Av = λv then A⁻¹v = (1/λ)v. So the eigenvalues flip to 1/2 and 1/5."
    },
    {
     "difficulty": 3,
     "question": "A = M{2,1,0;0,3,4;0,0,5}. Find the eigenvalues of A² + 2I.",
     "correct": "6, 11, 27",
     "wrong": [
      "4, 9, 25",
      "2, 3, 5",
      "4, 5, 7"
     ],
     "wrong_explain": [
      {
       "mistake": "Those are for A². You forgot the + 2 from 2I.",
       "lesson": 1
      },
      {
       "mistake": "Those are the eigenvalues of A itself. Apply λ² + 2 to each.",
       "lesson": 1
      },
      {
       "mistake": "You added 2 but forgot to square: λ² + 2, not λ + 2.",
       "lesson": 1
      }
     ],
     "worked_answer": "A is triangular, so its eigenvalues are 2, 3, 5. For A² + 2I each λ becomes λ² + 2: 6, 11, 27."
    }
   ],
   "homework": [
    {
     "question": "A 2 × 2 matrix has trace 10 and determinant 21. Find its eigenvalues.",
     "answer": "λ² − 10λ + 21 = 0, so λ = 3 and 7."
    },
    {
     "question": "The eigenvalues of A are 1, −1 and 3. Find the eigenvalues of A³ and det A.",
     "answer": "A³: 1, −1, 27. det A = 1 · (−1) · 3 = −3."
    }
   ]
  },
  {
   "id": "diag",
   "level": "eng",
   "name": "Diagonalisation and powers",
   "lessons": [
    {
     "title": "What diagonalisation means",
     "explain": "A = PDP⁻¹, where P has n independent eigenvectors as columns and D has the eigenvalues. An n × n matrix is diagonalisable only if it has n independent eigenvectors. Being triangular is not enough.",
     "example": "Is M{2,1;0,2} diagonalisable?",
     "steps": [
      "It is triangular, so λ = 2 twice.",
      "A − 2I = M{0,1;0,0}, so the only condition is y = 0.",
      "Every eigenvector is a multiple of (1, 0): only one independent eigenvector.",
      "So it is not diagonalisable."
     ],
     "my_video_url": ""
    },
    {
     "title": "Performing diagonalisation",
     "explain": "Put the eigenvectors in P as columns and the eigenvalues in D in the same order.",
     "example": "A = M{5,4;1,2} has λ = 6 with (4, 1) and λ = 1 with (1, −1). Find P and D.",
     "steps": [
      "P = M{4,1;1,-1} (eigenvector for 6 first).",
      "D = M{6,0;0,1} (6 first, in the same order).",
      "Check AP = PD: AP = M{24,1;6,-1}.",
      "PD = M{24,1;6,-1}. ✓"
     ],
     "my_video_url": ""
    },
    {
     "title": "Using it for powers",
     "explain": "Aⁿ = PDⁿP⁻¹, because each P⁻¹P in the middle cancels. Only D gets the power, and you raise each diagonal entry.",
     "example": "If A = PDP⁻¹ with D = M{2,0;0,3}, write A⁴.",
     "steps": [
      "A² = PDP⁻¹·PDP⁻¹ = PD²P⁻¹, because P⁻¹P = I.",
      "In the same way A⁴ = PD⁴P⁻¹.",
      "D⁴ = M{16,0;0,81}.",
      "A⁴ is not 4A, and P is not raised to any power."
     ],
     "my_video_url": ""
    },
    {
     "title": "Diagonalisation and power of a matrix",
     "explain": "Work out PDⁿ first, then multiply by P⁻¹.",
     "example": "A = M{5,4;1,2}, P = M{4,1;1,-1}, D = M{6,0;0,1}. Find A².",
     "steps": [
      "P⁻¹ = (1/5) × M{1,1;1,-4}.",
      "D² = M{36,0;0,1}, so PD² = M{144,1;36,-1}.",
      "PD²P⁻¹ = (1/5) × M{145,140;35,40} = M{29,28;7,8}.",
      "Check directly: A·A = M{29,28;7,8}. ✓"
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "A = PDP⁻¹ with D diagonal. Which is A⁵?",
     "correct": "PD⁵P⁻¹",
     "wrong": [
      "P⁵D⁵P⁻⁵",
      "5PDP⁻¹",
      "P⁵DP⁻⁵"
     ],
     "wrong_explain": [
      {
       "mistake": "The inner P⁻¹P pairs cancel, so P and P⁻¹ appear only once.",
       "lesson": 3
      },
      {
       "mistake": "A⁵ is a power, not 5 times A.",
       "lesson": 3
      },
      {
       "mistake": "It is D that gets the power, not P.",
       "lesson": 3
      }
     ],
     "worked_answer": "A⁵ = (PDP⁻¹)(PDP⁻¹)… and each P⁻¹P in the middle cancels, leaving PD⁵P⁻¹. D⁵ just raises each diagonal entry to the 5th power."
    },
    {
     "difficulty": 2,
     "question": "A = M{4,1;2,3} and P = M{1,1;1,-2} (its eigenvectors as columns). Find D = P⁻¹AP.",
     "correct": "M{5,0;0,2}",
     "wrong": [
      "M{2,0;0,5}",
      "M{4,0;0,3}",
      "M{7,0;0,10}"
     ],
     "wrong_explain": [
      {
       "mistake": "Right numbers, wrong order. D follows the order of the eigenvectors in P.",
       "lesson": 2
      },
      {
       "mistake": "The diagonal of A is not its eigenvalues unless A is triangular.",
       "lesson": 2
      },
      {
       "mistake": "7 and 10 are the trace and determinant of A.",
       "lesson": 2
      }
     ],
     "worked_answer": "Column 1 of P is (1, 1), the eigenvector for λ = 5. Column 2 is (1, −2), for λ = 2. So D = diag(5, 2), in the same order as the columns."
    },
    {
     "difficulty": 3,
     "question": "Is M{1,1;0,1} diagonalisable?",
     "correct": "No: λ = 1 repeats but there is only one independent eigenvector",
     "wrong": [
      "Yes: it is triangular",
      "Yes: every 2 × 2 matrix is",
      "No: its determinant is 0"
     ],
     "wrong_explain": [
      {
       "mistake": "Being triangular gives you the eigenvalues, not enough eigenvectors.",
       "lesson": 1
      },
      {
       "mistake": "Some 2 × 2 matrices are not. You need 2 independent eigenvectors.",
       "lesson": 1
      },
      {
       "mistake": "det = 1, not 0. And a zero determinant doesn't decide this anyway.",
       "lesson": 1
      }
     ],
     "worked_answer": "λ = 1 appears twice, but A − I = M{0,1;0,0} gives only one independent eigenvector (1, 0). You need two, so A is not diagonalisable."
    }
   ],
   "homework": [
    {
     "question": "Diagonalise A = M{3,1;0,2}: find P and D.",
     "answer": "Eigenvalues 3 and 2. λ = 3: (1, 0). λ = 2: (1, −1). P = M{1,1;0,−1}, D = M{3,0;0,2}."
    },
    {
     "question": "For A = M{4,1;2,3} with P = M{1,1;1,−2} and D = M{5,0;0,2}, find A² using PD²P⁻¹.",
     "answer": "D² = M{25,0;0,4}, and PD²P⁻¹ = M{18,7;14,11}. Check: A·A gives the same."
    }
   ]
  },
  {
   "id": "ch",
   "level": "eng",
   "name": "Cayley-Hamilton theorem",
   "lessons": [
    {
     "title": "Characteristic equation",
     "explain": "The characteristic equation is det(A − λI) = 0. For a 2 × 2 it is λ² − (trace)λ + det = 0, where det = ad − bc.",
     "example": "Find the characteristic equation of M{2,3;1,4}.",
     "steps": [
      "Trace = 2 + 4 = 6, so the λ term is −6λ.",
      "det = 2·4 − 3·1 = 5.",
      "λ² − 6λ + 5 = 0."
     ],
     "my_video_url": ""
    },
    {
     "title": "Using Cayley-Hamilton",
     "explain": "Every square matrix satisfies its own characteristic equation (put A for λ and I for the number). Use it to write higher powers using only A and I.",
     "example": "For A = M{2,3;1,4}, A² − 6A + 5I = O. Write A³ using only A and I.",
     "steps": [
      "A² = 6A − 5I.",
      "Multiply by A: A³ = 6A² − 5A.",
      "Replace A²: A³ = 6(6A − 5I) − 5A.",
      "6 × (−5I) = −30I, so A³ = 36A − 30I − 5A = 31A − 30I."
     ],
     "my_video_url": ""
    },
    {
     "title": "Solving for the inverse",
     "explain": "Move the I term to one side, take out A as a factor, then divide.",
     "example": "A = M{2,3;1,4} satisfies A² − 6A + 5I = O. Find A⁻¹.",
     "steps": [
      "Move 5I across: A² − 6A = −5I.",
      "Take out A, keeping the minus: A(A − 6I) = −5I.",
      "So A⁻¹ = −(1/5)(A − 6I) = (1/5)(6I − A).",
      "6I − A = M{4,-3;-1,2}, so A⁻¹ = (1/5) × M{4,-3;-1,2}.",
      "Check: A·M{4,-3;-1,2} = M{5,0;0,5}. ✓"
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Find the characteristic equation of M{1,2;3,4}.",
     "correct": "λ² − 5λ − 2 = 0",
     "wrong": [
      "λ² + 5λ − 2 = 0",
      "λ² − 5λ + 2 = 0",
      "λ² − 5λ + 10 = 0"
     ],
     "wrong_explain": [
      {
       "mistake": "The λ term is −(trace)λ.",
       "lesson": 1
      },
      {
       "mistake": "det = 1·4 − 2·3 = −2, so the constant is −2.",
       "lesson": 1
      },
      {
       "mistake": "You used ad + bc. The determinant is ad − bc.",
       "lesson": 1
      }
     ],
     "worked_answer": "λ² − (trace)λ + det = 0, with trace 5 and det 4 − 6 = −2."
    },
    {
     "difficulty": 2,
     "question": "A = M{1,2;3,4} satisfies A² − 5A − 2I = O. Use this to find A⁻¹.",
     "correct": "(A − 5I)/2",
     "wrong": [
      "(A + 5I)/2",
      "(5I − A)/2",
      "(A − 5I)/(−2)"
     ],
     "wrong_explain": [
      {
       "mistake": "Factor A² − 5A as A(A − 5I), keeping the minus.",
       "lesson": 2
      },
      {
       "mistake": "Sign slip when moving 2I across.",
       "lesson": 3
      },
      {
       "mistake": "Sign slip: A(A − 5I) = +2I.",
       "lesson": 3
      }
     ],
     "worked_answer": "A² − 5A = 2I, so A(A − 5I) = 2I. Divide by 2: A⁻¹ = (A − 5I)/2."
    },
    {
     "difficulty": 3,
     "question": "A satisfies A² = 3A − 2I. Write A³ using only A and I.",
     "correct": "7A − 6I",
     "wrong": [
      "9A − 6I",
      "7A − 2I",
      "3A − 2I"
     ],
     "wrong_explain": [
      {
       "mistake": "You forgot the −2A from A·(−2I).",
       "lesson": 2
      },
      {
       "mistake": "3·(−2I) = −6I.",
       "lesson": 2
      },
      {
       "mistake": "That is A², not A³. Multiply once more by A.",
       "lesson": 2
      }
     ],
     "worked_answer": "A³ = A·A² = 3A² − 2A = 3(3A − 2I) − 2A = 7A − 6I."
    }
   ],
   "homework": [
    {
     "question": "Verify Cayley-Hamilton for M{2,1;1,2} and use it to find A⁻¹.",
     "answer": "λ² − 4λ + 3 = 0 and A² − 4A + 3I = O. So A⁻¹ = (4I − A)/3 = (1/3)M{2,−1;−1,2}."
    },
    {
     "question": "For A = M{1,2;3,4}, A² = 5A + 2I. Write A³ in terms of A and I.",
     "answer": "A³ = 5A² + 2A = 5(5A + 2I) + 2A = 27A + 10I."
    }
   ]
  },
  {
   "id": "qform",
   "level": "eng",
   "name": "Quadratic forms",
   "lessons": [
    {
     "title": "Writing a quadratic form as a matrix",
     "explain": "For ax² + 2hxy + by² the symmetric matrix is M{a,h;h,b}. Split the xy coefficient in half between the two off-diagonal places.",
     "example": "Write 3x² + 8xy − y² as XᵀAX.",
     "steps": [
      "x² coefficient 3 goes first on the diagonal.",
      "y² coefficient −1 goes second on the diagonal.",
      "8xy splits into 4 and 4.",
      "A = M{3,4;4,-1}."
     ],
     "my_video_url": ""
    },
    {
     "title": "Nature of a quadratic form",
     "explain": "Find the eigenvalues of its matrix. All positive: positive definite. All negative: negative definite. Some zero and the rest all one sign: semi-definite. Mixed signs: indefinite. Positive coefficients alone don't decide it.",
     "example": "Find the nature of 3x² + 2xy + 3y² and of x² + 6xy + y².",
     "steps": [
      "3x² + 2xy + 3y² gives M{3,1;1,3}: λ² − 6λ + 8 = 0, so λ = 2 and 4.",
      "Both positive: positive definite.",
      "x² + 6xy + y² gives M{1,3;3,1}: λ² − 2λ − 8 = 0, so λ = 4 and −2.",
      "One positive and one negative: indefinite, even though every coefficient is positive."
     ],
     "my_video_url": ""
    }
   ],
   "questions": [
    {
     "difficulty": 1,
     "question": "Which symmetric matrix A gives x² + 6xy + 5y² = Xᵀ A X?",
     "correct": "M{1,3;3,5}",
     "wrong": [
      "M{1,6;6,5}",
      "M{1,6;0,5}",
      "M{5,3;3,1}"
     ],
     "wrong_explain": [
      {
       "mistake": "The 6xy is shared between two places, so each gets 6/2 = 3.",
       "lesson": 1
      },
      {
       "mistake": "That isn't symmetric. Split 6 into 3 and 3.",
       "lesson": 1
      },
      {
       "mistake": "The x² coefficient (1) goes first on the diagonal, y² (5) second.",
       "lesson": 1
      }
     ],
     "worked_answer": "Squares go on the diagonal (1 and 5). The xy coefficient 6 is split in half: 3 in each off-diagonal place."
    },
    {
     "difficulty": 2,
     "question": "What is the nature of 2x² + 2xy + 2y²?",
     "correct": "positive definite",
     "wrong": [
      "negative definite",
      "indefinite",
      "positive semi-definite"
     ],
     "wrong_explain": [
      {
       "mistake": "Negative definite needs all eigenvalues below 0. Here they are 1 and 3.",
       "lesson": 2
      },
      {
       "mistake": "Indefinite needs one positive and one negative eigenvalue.",
       "lesson": 2
      },
      {
       "mistake": "Semi-definite needs a zero eigenvalue. Here none is 0.",
       "lesson": 2
      }
     ],
     "worked_answer": "Its matrix is M{2,1;1,2}, with eigenvalues 1 and 3. Both are positive, so it is positive definite."
    },
    {
     "difficulty": 3,
     "question": "What is the nature of x² + 4xy + y²?",
     "correct": "indefinite",
     "wrong": [
      "positive definite",
      "positive semi-definite",
      "negative definite"
     ],
     "wrong_explain": [
      {
       "mistake": "All coefficients being positive does not make it positive definite. Check the eigenvalues: 3 and −1.",
       "lesson": 2
      },
      {
       "mistake": "Semi-definite needs no negative eigenvalue. Here one is −1.",
       "lesson": 2
      },
      {
       "mistake": "One eigenvalue (3) is positive, so it can't be negative definite.",
       "lesson": 2
      }
     ],
     "worked_answer": "Its matrix is M{1,2;2,1}, with eigenvalues 3 and −1. One positive and one negative means indefinite. (Try x = 1, y = −1: you get −2.)"
    }
   ],
   "homework": [
    {
     "question": "Write the matrix of 3x² − 4xy + y².",
     "answer": "M{3,−2;−2,1}"
    },
    {
     "question": "Find the nature of 3x² + 5y².",
     "answer": "Matrix M{3,0;0,5}, eigenvalues 3 and 5, both positive: positive definite."
    }
   ]
  }
 ]
};
