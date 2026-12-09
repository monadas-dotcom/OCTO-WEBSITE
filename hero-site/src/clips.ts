// Octo's animated clips (512px, transparent WebP) from the app's assets.
import talk from '@assets/character/clips/talk.webp';
import hug from '@assets/character/clips/moment_hug.webp';
import celebrate from '@assets/character/clips/moment_celebrate.webp';
import idea from '@assets/character/clips/moment_idea.webp';
import cool from '@assets/character/clips/moment_cool.webp';
import peek from '@assets/character/clips/moment_peek.webp';
import music from '@assets/character/clips/moment_music.webp';
import sleep from '@assets/character/clips/moment_sleep.webp';
import care from '@assets/character/clips/moment_care.webp';
import rain from '@assets/character/clips/moment_rain.webp';
import travel from '@assets/character/clips/moment_travel.webp';
import cozy from '@assets/character/clips/moment_cozy.webp';
import gift from '@assets/character/clips/moment_gift.webp';
import camera from '@assets/character/clips/moment_camera.webp';
import discover from '@assets/character/clips/moment_discover.webp';
import policy from '@assets/character/clips/costume_policy-advisor.webp';
import mechanic from '@assets/character/clips/costume_mechanic.webp';
import doctor from '@assets/character/clips/costume_doctor-health.webp';
import claims from '@assets/character/clips/costume_claims-advisor.webp';
import roadside from '@assets/character/clips/costume_roadside-assistance.webp';
import traveller from '@assets/character/clips/costume_traveller.webp';
// Cut from the main site's assets/char/clips webm files, looping only the middle part where the prop shows.
import work from '@assets/character/clips/moment_work.webp';
import support from '@assets/character/clips/costume_chat-support.webp';
import still from '@assets/images/octo-still.png';
import wave from '@assets/images/octo-320.webp';

export const clips = {
  talk, hug, celebrate, idea, cool, peek, music, sleep, care, rain, travel, cozy, gift, camera, discover,
  policy, mechanic, doctor, claims, roadside, traveller, work, support, still, wave,
};
export type ClipName = keyof typeof clips;
