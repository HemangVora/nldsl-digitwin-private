import type { Building } from '../site'
import type { Point } from '../ground'
import type { Rest, Travel } from './motion'

export type Stop = Point & { gait: Travel; pose: Rest; wait: number; yaw: number }
export type Job = { routine: Stop[]; alarm: Stop[]; response: Stop[]; manual: Stop[]; hall: Stop[]; transfer: Stop[]; lift: boolean }
const pi = Math.PI
function stop(x: number, z: number, yaw = 0, pose: Rest = 'idle', gait: Travel = 'walk', wait = 3): Stop {
  return { x, z, yaw, pose, gait, wait }
}
const check = (x: number,z: number) => stop(x,z,pi,'inspect','walk',6)
const load = (x: number,z: number) => stop(x,z,pi/2,'idle','carry',2)
const push = (x: number,z: number) => stop(x,z,pi,'idle','push',2)

/** In local metres. Keep through-aisles clear at both ends of each shift.
 * The first two jobs are the response team, the last is the forklift driver. */
export function jobs(h: Building): Job[] {
  const air = h.id === 'airport', potato = h.id === 'potato'
  const gate = h.middle.z + h.size[2] / 2 + (air ? 20 : 17)
  const gx = h.middle.x
  const routine = potato ? [
    [check(29.5,-3),stop(29.6,8.6)],
    [stop(18,10),stop(25,11,1,'wave')],
    [stop(-14.9,6),load(-20,-6)],
    [stop(-10,-5),load(-15.6,5.6)],
    [stop(0,5.8),load(0,-11)],
    [stop(10,-4),load(14.6,5.6)],
    [stop(15.6,6.4),load(20,-8)],
    [check(-20,-16.7),check(-20,-10)],
    [push(-4.7,2.3),push(6,2.3)],
    [check(20,-16.8),check(20,-12)],
  ] : air ? [
    [stop(-4,-17),check(-4,-23)],
    [check(-2,-10),stop(-2,-15.8)],
    [stop(-14,10),load(-16,-6)],
    [stop(-8,9),load(-10,1)],
    [stop(2,10),load(5.6,-3)],
    [stop(10,5.9),load(10,1)],
    [stop(-4,-5),load(-3,8)],
    [stop(-14.4,-8.7,pi,'inspect'),check(-16,-10)],
    [push(2,-7),push(2,4)],
    [check(8,5.5),check(13,5.6)],
    [stop(18,-14,0,'wave'),stop(19,-6)],
    [stop(-18,1,0,'inspect'),stop(-20,7)],
  ] : [
    [stop(16.2,7),check(17.4,-.5)],
    [stop(12.6,12.5),stop(9,16,1,'wave')],
    [stop(-12.2,10.2),load(-12.2,-5)],
    [stop(-7.7,-4.8),load(-7.7,10.5)],
    [stop(-3,2),load(-3.35,-3.5)],
    [check(-12.2,-7.6),check(-12.2,-6)],
    [push(2,1.2),push(6.8,1.2)],
    [check(-7.6,-7.5),check(-7.6,-6.1)],
  ]
  const talkX = air ? 11 : potato ? -6 : -4, talkZ = air ? 9 : potato ? 10 : 16
  routine.push(
    [stop(talkX,talkZ,pi/2,'idle','walk',14),stop(talkX,talkZ+1,pi/2,'inspect','walk',3)],
    [stop(talkX+1.4,talkZ,-pi/2,'idle','walk',14),stop(talkX+1.4,talkZ+1,-pi/2,'idle','walk',3)],
    [stop(gx-1.9,gate-1.4,0,'wave','walk',6),stop(gx-1.9,gate-5,0,'idle','walk',5)],
    air ? [stop(-13,6,pi),stop(-13,1.6,pi)] :
    potato ? [stop(-22,11,pi),stop(-10,11,pi)] : [stop(5,18,pi),stop(12,18,pi)],
  )
  return routine.map((list,i) => {
    const lift = i === routine.length - 1
    const runner = i < 2
    const x = (i-2)%5, z = Math.floor((i-2)/5)
    // Keep the apron doors and hoist ramps clear. Muster on the same
    // side of the door as the normal task wherever possible.
    const apron = i===10 ? stop(16,-15,pi) : i<8 ? stop(-20+(i-2)%3*1.5,1.8+Math.floor((i-2)/3)*1.6,pi)
      : stop(1+(i-8)*1.45,-6.4,pi)
    const dock = i>=10 ? stop(23+(i-10)*1.4,9.1,pi/2) : stop(16+x*1.6,1.3+z*1.9,pi/2)
    const alarm = runner ? air ? stop(-4.8+i*1.3,-25,-pi/2,'inspect','run')
      : potato ? stop(28+i*2.5,-3.5,pi,'inspect','run')
      : stop(10.5+i*2,-6,pi,'inspect','run')
      : lift ? list[0] : air ? apron
      : potato ? dock
      : stop(.1+x*1.75,-2.6+z*2.2,pi/2)
    let response = [alarm]
    if (air && runner) {
      response = [stop(-5+i*1.3,-24,pi,'idle','run',1),
        stop(-16.7+i*1.5,-5.1,pi,'inspect',i ? 'walk' : 'push')]
    } else if (!air && (runner || lift)) {
      const start = potato ? 10 : 6
      const end = potato ? 35.8 : 21.8
      response = [stop(start,gate-6,pi/2,'wave',lift ? 'walk' : 'run',2),
        stop(end, potato ? 10 : 14, pi),stop(end, potato ? -3 : -4.5,-pi/2,'inspect')]
      if (!lift) for (const q of response) { q.x += i ? 1.7 : -1.7; q.z += i ? 2 : 1 }
    }
    const manual = runner && !air ? [potato ? check(26.4+i*5,-5) : check(10+i*3,-4)] : [alarm]
    const hall = runner && air ? [stop(5.5-i*1.2,3,pi/2,'inspect','run')] : [alarm]
    const transfer = runner && air ? [hall[0],response[1]] : response
    return { routine:list, alarm:[alarm], response, manual, hall, transfer, lift }
  })
}
