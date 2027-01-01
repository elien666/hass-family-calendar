import React, { memo } from 'react'
import Icon from '../utils/mdi-icon'
import { mdiChevronLeft, mdiChevronRight, mdiLoading, mdiCalendarMonthOutline } from '@mdi/js'
import styled from 'styled-components'
import clsx from 'clsx'
import Clock from './clock'
import Doorbell from '../components/doorbell'
import Livetrack from '../components/livetrack'

const Div = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100px;

  @media only screen and (max-width: 1200px) {
    height: auto;
  }
  
  svg.indicator {
    margin-left: 1rem;
    animation: spin 1s infinite linear;
    visibility: hidden;

    &.isLoading {
      visibility: visible;
    }
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(359deg);
    }
  }

  .buttons {
    display: flex;
    align-items: center;
    
    svg {
      cursor: pointer;
    }

    .monthButton {
      margin-left: 10px;
      padding: 4px;
      border-radius: 6px;
      touch-action: manipulation;

      &:active { background-color: #3a3a44; }
      &:focus-visible { outline: solid 2px #ffffff; outline-offset: 2px; }
    }

    button {
      cursor: pointer;
      background-color: transparent;
      padding: 6px 12px;
      border-radius: 4px;
      color: #ffffff;
      border: solid 1px #a1a0a0;
      margin-left: 1rem;
    }
  }

`

const Header = ({ nextWeek, previousWeek, startWeekWithToday, onOpenMonth }) => {

  return (
    <Div>

      <div className={'buttons'}>
        <Icon path={mdiChevronLeft}
              size={'32px'}
              color='#ffffff'
              onClick={previousWeek}/>
        <Icon path={mdiChevronRight}
              size={'32px'}
              color='#ffffff'
              onClick={nextWeek}/>
        <button onClick={startWeekWithToday}>Today</button>
        <Icon path={mdiCalendarMonthOutline}
              size={'30px'}
              color='#ffffff'
              className={'monthButton'}
              role={'button'}
              tabIndex={0}
              aria-label={'Monatsübersicht'}
              onClick={onOpenMonth}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpenMonth?.()
                }
              }}/>
        {/* Vor der Türklingel: deren Overlay liegt im DOM später und damit obenauf */}
        <Livetrack />
        <Doorbell />
      </div>

      <Clock />

      <Icon path={mdiLoading}
            size={'32px'}
            color='#ffffff' className={clsx( 'indicator' )}/>

    </Div>
  )
}

export default memo(Header)