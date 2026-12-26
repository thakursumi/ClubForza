import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveUpRight } from 'lucide-react';
import { trackEvent } from '../data/siteConfig';

const goals = [
  { label: 'Build strength', interest: 'Build strength', image: '/images/strength.jpg', copy: 'Start with the fundamentals. Ask the team how to approach progressive strength training at the club.' },
  { label: 'Improve endurance', interest: 'Improve endurance', image: '/images/cardio.jpg', copy: 'Make stamina part of your routine. Talk through the training options that may suit your goals.' },
  { label: 'General fitness', interest: 'General fitness', image: '/images/interior.jpg', copy: 'Looking for a well-rounded place to train? Tell the team what a good routine looks like for you.' },
  { label: 'Return to training', interest: 'Return to training', image: '/images/coaching.jpg', copy: 'Pick up at your own pace. Share where you are starting from and ask about current support.' },
];

export function GoalSelector() {
  const [active, setActive] = useState(0);
  const goal = goals[active];
  return <div className="goal-selector">
    <div className="goal-options" role="group" aria-label="Choose a training interest">
      {goals.map((item, index) => <button type="button" key={item.label} className={`goal-option ${active === index ? 'selected' : ''}`} aria-pressed={active === index} onClick={() => { setActive(index); trackEvent('program_interest', { goal: item.interest }); }}><span className="goal-index">0{index + 1}</span><span>{item.label}</span><MoveUpRight size={15} /></button>)}
    </div>
    <div className="goal-detail" aria-live="polite">
      <img src={goal.image} alt="" loading="lazy" />
      <div className="goal-detail-overlay"><span className="eyebrow">A GOOD PLACE TO BEGIN</span><p>{goal.copy}</p><Link to={`/membership?goal=${encodeURIComponent(goal.interest)}`} className="text-link">Talk to our team <ArrowRight size={15} /></Link></div>
    </div>
  </div>;
}
