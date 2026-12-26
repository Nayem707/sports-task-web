import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FadeIn, HoverLift, Stagger, StaggerItem } from '@/shared/ui/Motion'

describe('motion components', () => {
  it('renders children through the reusable animation wrappers', () => {
    render(
      <FadeIn>
        <Stagger>
          <StaggerItem>
            <HoverLift>
              <p>Animated content</p>
            </HoverLift>
          </StaggerItem>
        </Stagger>
      </FadeIn>,
    )

    expect(screen.getByText('Animated content')).toBeInTheDocument()
  })
})
