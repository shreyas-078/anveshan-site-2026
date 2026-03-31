import { useState, useEffect, useCallback, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&!'

export function useTextScramble(finalText: string, speed = 40) {
  const [output, setOutput] = useState(finalText)
  const frame = useRef<ReturnType<typeof setInterval> | null>(null)

  const scramble = useCallback(() => {
    let iteration = 0
    if (frame.current) clearInterval(frame.current)
    frame.current = setInterval(() => {
      setOutput(
        finalText
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (i < Math.floor(iteration)) return finalText[i]
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
      )
      iteration += 0.4
      if (iteration > finalText.length) {
        clearInterval(frame.current!)
        setOutput(finalText)
      }
    }, speed)
  }, [finalText, speed])

  useEffect(() => {
    scramble()
    return () => {
      if (frame.current) clearInterval(frame.current)
    }
  }, [scramble])

  return { output, scramble }
}
