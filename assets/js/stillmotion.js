(() => {
  'use strict'
  const one = s => document.querySelector(s)
  const many = s => [...document.querySelectorAll(s)]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const autoplay = !reduced.matches && !navigator.connection?.saveData
  const onToggle = (button, playing) => {
    button.classList.toggle('running', playing)
    button.setAttribute('aria-label', playing ? button.dataset.pause : button.dataset.play)
  }

  const menu = one('.menu')
  function setMenu(open) {
    one('.mast').classList.toggle('expanded', open)
    menu.setAttribute('aria-expanded', open)
  }
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true')
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false)
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false)
      menu.focus()
    }
  })

  // Never start background video until it can actually be seen.
  function observe(element, update) {
    let visible = false
    const notify = () => update(visible && !document.hidden)
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting
      notify()
    }).observe(element)
    document.addEventListener('visibilitychange', notify)
  }
  function ambient(video, play) {
    if (!play) { video.pause(); return }
    if (!video.src) {
      video.src = video.dataset.src
      video.onplaying = () => video.classList.add('ready')
    }
    video.play().catch(() => {})
  }

  const hero = one('.hero')
  const slides = many('.scene')
  const thumbs = many('[data-scene]')
  const toggle = one('.film .toggle')
  const ring = one('.ring circle')
  let selected = 0, running = autoplay, showing = false
  let elapsed = 0, last = 0, raf
  function tick(t) {
    if (last) elapsed += t - last
    last = t
    const duration = slides[selected].querySelector('video') ? 10500 : 8000
    if (elapsed >= duration) { choose(selected + 1); return }
    ring.style.strokeDashoffset = 1 - elapsed / duration
    raf = requestAnimationFrame(tick)
  }
  function syncHero() {
    cancelAnimationFrame(raf)
    last = 0
    onToggle(toggle, running)
    slides.forEach((slide, i) => {
      const v = slide.querySelector('video')
      if (v) ambient(v, i === selected && running && showing)
    })
    if (running && showing) raf = requestAnimationFrame(tick)
  }
  function loadImage(index) {
    const img = slides[index].querySelector('img')
    if (!img.hasAttribute('src')) {
      img.srcset = img.dataset.srcset
      img.src = img.dataset.src
    }
  }
  function choose(index) {
    selected = (index + slides.length) % slides.length
    loadImage(selected)
    elapsed = 0
    ring.style.strokeDashoffset = 1
    slides.forEach((slide,i) => {
      slide.classList.toggle('current', selected === i)
      thumbs[i].setAttribute('aria-pressed', selected === i)
    })
    one('.position b').textContent = String(selected + 1).padStart(2, '0')
    syncHero()
  }
  thumbs.forEach((thumb,i) => { thumb.onclick = () => choose(i) })
  one('.prev').onclick = () => choose(selected - 1)
  one('.next').onclick = () => choose(selected + 1)
  toggle.onclick = () => { running = !running; syncHero() }
  observe(hero, active => { showing = active; syncHero() })
  hero.addEventListener('keydown', e => {
    if (!e.target.closest('.film')) return
    if (e.key === 'ArrowRight') choose(selected + 1)
    if (e.key === 'ArrowLeft') choose(selected - 1)
  })

  const board = one('.board')
  const tiles = many('.tile')
  tiles[0].classList.add("leader")
  const tileToggle = one('.tile-toggle')
  const layouts = many('[data-layout]')
  const hint = one('#how')
  const message = hint.querySelector('[aria-live]')
  const initial = [...message.childNodes]
  let tilePlay = autoplay, inView = false
  function syncTiles() {
    onToggle(tileToggle, tilePlay)
    many('.tile video').forEach(v => ambient(v, tilePlay && inView))
  }
  observe(board, active => { inView = active; syncTiles() })
  tileToggle.onclick = () => { tilePlay = !tilePlay; syncTiles() }
  reduced.addEventListener('change', e => {
    if (e.matches) { running = tilePlay = false; syncHero(); syncTiles() }
  })
  function arrange(change) {
    const old = tiles.map(el => el.getBoundingClientRect())
    change()
    if (reduced.matches) return
    tiles.forEach((el, i) => {
      const rect = el.getBoundingClientRect()
      const x = old[i].left - rect.left, y = old[i].top - rect.top
      el.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],{duration:330,easing:'ease-out'})
    })
  }
  let from, drag, resetHint
  function select(tile) {
    clearTimeout(resetHint)
    tiles.forEach(el => el.setAttribute('aria-pressed', el === tile))
    from = tile
    if (tile) message.textContent = hint.dataset.next
    else message.replaceChildren(...initial)
  }
  function swap(a,b) {
    const i = tiles.indexOf(a), j = tiles.indexOf(b)
    // Use grid order so both videos keep playing when the tiles move.
    arrange(() => {
      tiles[i] = b
      tiles[j] = a
      tiles.forEach((el,n) => { el.style.order = n; el.classList.toggle("leader",n === 0) })
    })
    select(null)
    message.textContent = hint.dataset.done
    resetHint = setTimeout(() => select(null), 2200)
  }
  layouts.forEach(button => {
    button.onclick = () => {
      select(null)
      layouts.forEach(el => el.setAttribute('aria-pressed', el === button))
      arrange(() => { board.dataset.mode = button.dataset.layout })
    }
  })
  function under(e) {
    return document.elementFromPoint(e.clientX,e.clientY)?.closest('.tile')
  }
  function release() {
    drag = null
    tiles.forEach(el => el.classList.remove('picked','target'))
  }
  board.addEventListener('keydown', e => {
    if (e.key === 'Escape') { release(); select(null) }
  })
  tiles.forEach(tile => {
    tile.onclick = e => {
      if (e.detail && tile.dataset.dragged) return
      if (from && from !== tile) swap(from,tile)
      else select(from === tile ? null : tile)
    }
    tile.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return
      delete tile.dataset.dragged
      drag = {id:e.pointerId,x:e.clientX,y:e.clientY}
      tile.setPointerCapture(e.pointerId)
    }
    tile.onpointermove = e => {
      if (!drag || drag.id !== e.pointerId) return
      if (Math.hypot(e.clientX-drag.x,e.clientY-drag.y) < 9 && !tile.dataset.dragged) return
      tile.dataset.dragged = 'yes'
      tile.classList.add('picked')
      const dest = under(e)
      tiles.forEach(el => el.classList.toggle('target',el !== tile && el === dest))
    }
    tile.onpointerup = e => {
      if (!drag || drag.id !== e.pointerId) return
      const dest = under(e)
      if (tile.dataset.dragged && dest && dest !== tile) swap(tile,dest)
      release()
    }
    tile.onpointercancel = release
  })

  const screen = one('#screen')
  const chapters = many('[data-demo]')
  const bar = one('.transport')
  const play = bar.querySelector('button')
  const seek = bar.querySelector('input')
  const error = one('.video-error')
  let chapter
  function syncDemo() {
    onToggle(play, !screen.paused)
    chapters.forEach(btn => {
      btn.classList.toggle('running', btn === chapter && !screen.paused)
      btn.setAttribute('aria-pressed',btn === chapter)
    })
  }
  function playDemo() {
    error.hidden = true
    screen.play().catch(e => {
      if (e.name !== 'AbortError') error.hidden = false
    })
  }
  const cover = one('.screen-cover')
  function start(btn) {
    cover.hidden = true
    chapter = btn
    one('.source-caption').hidden = btn.id !== 'demo-sources'
    screen.hidden = bar.hidden = false
    screen.setAttribute('aria-label',btn.querySelector('strong').textContent)
    screen.poster = btn.dataset.demo+'.jpg'
    screen.src = btn.dataset.demo+'.mp4'
    playDemo()
    syncDemo()
  }
  function toggleDemo() {
    if (screen.paused) {
      if (screen.duration - screen.currentTime < .12) screen.currentTime = 0
      playDemo()
    }
    else screen.pause()
  }
  screen.onplay = screen.onpause = syncDemo
  screen.ontimeupdate = () => {
    seek.value = screen.currentTime
    const t = Math.floor(screen.currentTime)
    bar.querySelector('time').textContent = Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
  }
  screen.onloadedmetadata = () => { seek.max = Math.ceil(screen.duration * 10) / 10 }
  seek.oninput = () => { screen.currentTime = Math.min(screen.duration, Number(seek.value)) }
  play.onclick = toggleDemo
  cover.onclick = () => { start(chapters[0]); play.focus({preventScroll:true}) }
  screen.onclick = toggleDemo
  const preview = one('.preview')
  function showPreview() {
    preview.scrollIntoView({block:'center'})
    play.focus({preventScroll:true})
  }
  chapters.forEach(btn => {
    btn.onclick = () => {
      if (btn === chapter && !screen.error) toggleDemo()
      else start(btn)
      const bounds = preview.getBoundingClientRect()
      if (!screen.paused && (bounds.top < 56 || bounds.bottom + 56 > innerHeight)) showPreview()
    }
  })
  function watch(link, btn) {
    link.onclick = e => {
      e.preventDefault()
      start(btn)
      showPreview()
    }
  }
  watch(one('.watch'), chapters[0])
  watch(one('.watch-sources'), one('#demo-sources'))
  observe(screen, active => {
    if (!active && !screen.paused && screen.currentTime > 1) screen.pause()
  })
})()
