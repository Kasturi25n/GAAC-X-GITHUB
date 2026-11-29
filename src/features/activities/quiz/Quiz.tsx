import { useState } from 'react'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { Button } from '@/components/ui'
import { progressStore } from '@/features/progress/progressStore'
import type { QuizQuestion } from '@/types/content'
import { ChoiceGroup } from '../shared/ChoiceGroup'
import { Feedback } from '../shared/Feedback'
import { ProgressBar } from '../shared/ProgressBar'
import type { Rng } from '../shared/random'
import { ScoreSummary } from '../shared/ScoreSummary'
import { prepareQuiz, scoreQuiz } from './quizLogic'

export const QUIZ_ID = 'lagrange-quiz'

export function Quiz({ questions, rng }: { questions: readonly QuizQuestion[]; rng?: Rng }) {
  const [items, setItems] = useState(() => prepareQuiz(questions, rng))
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [done, setDone] = useState(false)

  const score = scoreQuiz(items, answers)
  const q = items[index]
  const answered = answers[index] !== undefined

  const check = () => {
    if (selected === null) return
    setAnswers((a) => [...a, selected])
  }
  const next = () => {
    if (index === items.length - 1) {
      progressStore.recordQuizAttempt(QUIZ_ID, score, items.length)
      setDone(true)
    } else {
      setIndex(index + 1)
      setSelected(null)
    }
  }
  const restart = () => {
    setItems(prepareQuiz(questions, rng))
    setIndex(0)
    setAnswers([])
    setSelected(null)
    setDone(false)
  }

  if (done) {
    return (
      <div>
        <ScoreSummary score={score} total={items.length} onRestart={restart} restartLabel="Restart quiz" />
        <h3 className="mt-8 text-2xl font-semibold">Review your answers</h3>
        <ol className="mt-4 space-y-4">
          {items.map((item, i) => {
            const ok = answers[i] === item.correctIndex
            return (
              <li key={item.id} className="rounded-md border border-line bg-paper p-4">
                <p className="flex items-start gap-2 text-lg font-medium">
                  {ok ? (
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#3a6a51]" aria-hidden />
                  ) : (
                    <XCircle className="mt-1 h-5 w-5 shrink-0 text-[#9e4129]" aria-hidden />
                  )}
                  <span>
                    <span className="sr-only">{ok ? 'Correct: ' : 'Incorrect: '}</span>
                    {item.prompt}
                  </span>
                </p>
                {!ok && <p className="mt-2 pl-7 text-muted">Your answer: {item.options[answers[i]]}</p>}
                <p className="mt-1 pl-7">
                  Correct answer: <strong className="font-semibold">{item.options[item.correctIndex]}</strong>
                </p>
                <p className="mt-1 pl-7 text-muted">{item.explanation}</p>
              </li>
            )
          })}
        </ol>
      </div>
    )
  }

  return (
    <div>
      <ProgressBar label="Question" current={index + 1} total={items.length} score={score} />
      <p className="mb-2 text-sm font-medium uppercase tracking-[0.14em] text-muted">{q.topic}</p>
      <ChoiceGroup
        key={q.id}
        name={`quiz-${q.id}`}
        legend={q.prompt}
        options={q.options}
        value={answered ? answers[index] : selected}
        onChange={setSelected}
        correctIndex={answered ? q.correctIndex : undefined}
      />
      <Feedback correct={answered ? answers[index] === q.correctIndex : undefined}>{q.explanation}</Feedback>
      <div className="mt-6 flex justify-end">
        {answered ? (
          <Button size="lg" onClick={next}>
            {index === items.length - 1 ? 'See results' : 'Next question'}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Button>
        ) : (
          <Button size="lg" onClick={check} disabled={selected === null}>
            Check answer
          </Button>
        )}
      </div>
    </div>
  )
}
