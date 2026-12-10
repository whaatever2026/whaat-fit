/* General low-impact movement cues for adults. No equipment or rapid motions.
   Reference movements and basic setup:
   https://www.nhs.uk/live-well/exercise/sitting-exercises/
   https://www.uhsussex.nhs.uk/resources/active-10-bed-and-sitting-exercises/
   https://www.cuh.nhs.uk/patient-information/general-exercises/
   The game timings below are design choices, not health prescriptions. */
(function () {
  'use strict';

  window.WHAAT_EXERCISES = {
    Chair: {
      Arms: {
        hold: ['PALM PRESS', 'Sit tall with both feet planted. Bring your palms together below chest height and press lightly while breathing normally.'],
        move: ['ELBOW CURL', 'Keep your elbows beside you. Slowly bring your hands toward your shoulders, then lower. Use no weights.']
      },
      Legs: {
        hold: ['HEEL HOVER', 'Sit with both feet planted. Keep your toes on the floor and raise your heels a little. Hold gently, then lower.'],
        move: ['SEATED MARCH', 'Sit upright and lift one foot just off the floor. Lower it before switching sides.']
      },
      Core: {
        hold: ['SIT TALL', 'Plant both feet. Gently tighten your lower belly while sitting tall, then release. Keep breathing.'],
        move: ['SEATED TILT', 'With your feet supported, gently rock your pelvis so your lower back rounds slightly, then return upright.']
      }
    },
    Floor: {
      Arms: {
        hold: ['ELBOW PRESS', 'Lie on your back on a mat with knees bent and elbows beside you. Gently press your elbows into the mat while breathing.'],
        move: ['CEILING REACH', 'Lie on your back with knees bent. Reach an empty hand toward the ceiling, lower it gently, then switch arms.']
      },
      Legs: {
        hold: ['HEEL PRESS', 'Lie on your back on a mat with knees bent and feet down. Press your heels gently into the mat without lifting your hips.'],
        move: ['MAT HEEL SLIDE', 'Lie on your back with both knees bent. Slide one heel away along the mat, bring it back, then switch.']
      },
      Core: {
        hold: ['MAT BRACE', 'Lie on your back with knees bent and head supported. Gently firm your lower belly without flattening your back or holding your breath.'],
        move: ['BACK TILT', 'Lie on your back with knees bent and feet on the mat. Gently tip your pelvis so your lower back moves toward the mat, then release.']
      }
    },
    Bed: {
      Arms: {
        hold: ['SOFT FIST', 'Stay supported with forearms resting on the bed. Close your hands into loose fists and hold lightly, without squeezing hard.'],
        move: ['PALMS UP / DOWN', 'Rest your elbows beside you on the bed. Turn your palms up, then down, moving only as far as comfortable.']
      },
      Legs: {
        hold: ['GLUTE SET', 'Lie comfortably away from the edge of the bed. Lightly squeeze your buttock muscles without lifting your hips. Keep breathing.'],
        move: ['ANKLE PUMPS', 'With your legs comfortably supported, slowly draw your toes toward you, then point them gently away.']
      },
      Core: {
        hold: ['SUPPORTED BRACE', 'Support your head and bend your knees if comfortable. Breathe out, gently firm your lower belly, and keep breathing until you release.'],
        move: ['SMALL KNEE OPEN', 'Lie on your back with knees bent and feet supported. Let one knee move slightly outward without rolling your hips, bring it back, then switch.']
      }
    }
  };

  window.WHAAT_LEVELS = {
    1: { name: 'Gentle', hold: 4, move: 9, rest: 16, beat: 3 },
    2: { name: 'Beginner', hold: 5, move: 12, rest: 15, beat: 3 },
    3: { name: 'Intermediate', hold: 6, move: 15, rest: 14, beat: 3 },
    4: { name: 'Advanced', hold: 8, move: 18, rest: 14, beat: 3 }
  };
})();
