import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const assets = `${import.meta.env.BASE_URL}sorel/`
const products = [
  { name: 'Очищающий гель', description: 'Мягкое очищение без стянутости, 150 мл', price: 890, image: '7a16b9805230d4b3.png', alt: 'Очищающий гель SOREL во флаконе с дозатором', use: 'Нанесите на влажную кожу, мягко помассируйте и смойте водой.' },
  { name: 'Увлажняющая сыворотка', description: 'Гиалуроновая кислота и пантенол, 30 мл', price: 1490, image: '2acbbbb9409e2a44.png', alt: 'Увлажняющая сыворотка SOREL во флаконе с пипеткой', use: 'Нанесите несколько капель на чистую кожу перед кремом.' },
  { name: 'Крем для лица', description: 'Восстановление барьера с церамидами, 50 мл', price: 1290, image: '145b508c8188e5f5.png', alt: 'Крем для лица SOREL в баночке с деревянной крышкой', use: 'Нанесите на лицо после очищения или сыворотки, утром или вечером.' },
  { name: 'Солнцезащитный крем SPF 50', description: 'Невесомая защита без белого следа, 50 мл', price: 1190, image: 'f4b1cb844f4425f4.png', alt: 'Солнцезащитный крем SPF 50 SOREL в тюбике', use: 'Нанесите утром последним шагом ухода перед выходом на улицу. Обновляйте по инструкции на упаковке.' },
]
const advantages = [
  ['a1522d4a00f2009b.svg', 'Чистые ботанические составы', 'Формулы без силиконов, сульфатов и синтетических отдушек — только проверенные экстракты и физиологичные липиды.'],
  ['99a2819677633885.svg', 'Поддержка микробиома', 'Сбалансированный уровень pH 5.2–5.5 сохраняет защитный барьер кожи даже при ежедневном очищении.'],
  ['1d6176863bdee429.svg', 'Осознанное производство', 'Небольшие свежие партии, перерабатываемое матовое стекло и отказ от тестирования на животных.'],
]
const stats = [
  ['4 шага', 'полный базовый цикл'],
  ['96%', 'компонентов природного происхождения'],
  ['pH 5.4', 'физиологичный баланс'],
]
const nav = [['catalog', 'Каталог'], ['benefits', 'Преимущества'], ['about', 'О бренде'], ['contacts', 'Контакты']]
const information = [
  ['Доставка и оплата', 'Это учебный макет. Реальные заказы, оплата и доставка недоступны.'],
  ['Сертификаты качества', 'В учебном макете документы не приложены.'],
  ['Политика конфиденциальности', 'Ответы на вопросы и содержимое корзины доступны только в открытой странице. Они не сохраняются после перезагрузки и не отправляются на сервер.'],
]
const socials = ['Telegram', 'ВКонтакте', 'Pinterest']
const questions = [
  { title: 'Как ощущается кожа после умывания?', answers: ['Есть ощущение стянутости', 'Комфортно, без стянутости', 'Быстро появляется жирный блеск'] },
  { title: 'Что для вас сейчас важнее в уходе?', answers: ['Больше увлажнения', 'Поддержка защитного барьера', 'Самый простой базовый уход'] },
  { title: 'Когда вы планируете использовать средства?', answers: ['Утром', 'Вечером', 'Утром и вечером'] },
]

const shell = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16'
const sectionSpace = 'py-14 lg:py-20 xl:py-24'
const ruled = 'border-b border-line'
const heading = 'font-display text-[36px] leading-[1.08] font-medium tracking-[-0.25px] lg:text-[44px] lg:leading-[50px]'
const eyebrow = 'font-ui text-xs leading-4 font-medium tracking-[1.2px] text-muted uppercase'
const bodyCopy = 'text-[15px] leading-6 text-muted'
const action = 'inline-flex min-h-11 items-center justify-center rounded-md px-6 text-center font-ui text-sm leading-5 font-medium tracking-[0.2px] transition-colors'
const primary = `${action} bg-olive py-4 text-paper hover:bg-[#484d3e] disabled:cursor-not-allowed disabled:bg-stone disabled:text-muted`
const secondary = `${action} border border-olive px-6 py-4 text-olive hover:bg-stone`
const iconButton = 'grid size-11 shrink-0 place-items-center rounded-md border border-line font-ui text-lg font-medium hover:bg-stone'
const rubles = (n: number) => `${n.toLocaleString('ru-RU')} ₽`

function Photo({ image, alt, className, eager = false }: { image: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`${className} grid place-items-center bg-stone p-3 text-center text-sm text-muted`} role="img" aria-label={alt}>Изображение недоступно</div>
    : <img className={className} src={assets + image} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function ProductCard({ product, onDetails, onAdd, added }: { product: typeof products[number]; onDetails: () => void; onAdd: () => void; added: boolean }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-cream p-px">
      <Photo image={product.image} alt={product.alt} className="aspect-[3/4] w-full shrink-0 bg-stone object-cover" />
      <div className="mb-5 grow space-y-1 p-4">
        <h3 className="font-ui text-lg leading-[26px] font-medium">{product.name}</h3>
        <p className="text-[13px] leading-5 text-muted">{product.description}</p>
      </div>
      <div className="border-t border-line px-4 pt-[3px] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <p className="text-lg leading-7 whitespace-nowrap">{rubles(product.price)}</p>
          <button type="button" aria-label={`Подробнее о продукте: ${product.name}`} onClick={onDetails} className="min-h-11 text-left font-ui text-xs leading-4 font-medium tracking-[0.4px] text-muted underline underline-offset-2 hover:text-ink">Подробнее о продукте</button>
        </div>
        <button type="button" onClick={onAdd} className="min-h-11 w-full rounded-sm bg-olive px-2 py-2 font-ui text-sm leading-5 font-medium tracking-[0.2px] text-paper hover:bg-[#484d3e]">
          {added ? 'Добавлено ✓' : 'Добавить в корзину'}
        </button>
      </div>
    </article>
  )
}

function Modal({ title, children, onClose, drawer = false }: { title: string; children: ReactNode; onClose: () => void; drawer?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    const overflow = document.body.style.overflow
    element?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.body.style.overflow = overflow
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      className={`fixed max-w-none overflow-y-auto bg-cream text-ink shadow-2xl backdrop:bg-ink/50 ${drawer ? 'inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-full sm:w-[460px]' : 'inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100%_-_2rem),580px)] rounded-lg'}`}>
      <div className="min-w-0 p-5 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="dialog-title" className="font-display text-4xl leading-none font-medium sm:text-[44px]">{title}</h2>
          <button autoFocus type="button" id={drawer ? 'close-cart' : undefined} className={iconButton} onClick={onClose} aria-label="Закрыть">×</button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function RoutineQuiz({ addRoutine, close }: { addRoutine: (indices: number[]) => void; close: () => void }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<(number | undefined)[]>([])
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const question = questions[step]
  const recommended = [0]
  if (answers[1] === 0 || (answers[0] === 0 && answers[1] !== 2)) recommended.push(1)
  if (answers[0] !== 2 || answers[1] === 1 || answers[2] === 1) recommended.push(2)
  if (answers[2] !== 1) recommended.push(3)
  function move(next: number) {
    setStep(next)
    requestAnimationFrame(() => stepHeading.current?.focus())
  }
  if (!question) return (
    <div className="space-y-4">
      <h3 ref={stepHeading} tabIndex={-1} className="font-display text-3xl font-medium">Ваша базовая схема</h3>
      <p className={bodyCopy}>{['Утренний уход', 'Вечерний уход', 'Утренний и вечерний уход'][answers[2] ?? 0]}. Начните с очищения, а SPF используйте только утром.</p>
      <ol className="list-decimal space-y-2 border-y border-line py-4 pl-6 text-sm leading-6">
        {recommended.map((index) => <li key={index}><span className="font-ui font-medium">{products[index].name}</span><span className="block text-muted">{products[index].use}</span></li>)}
      </ol>
      <div className="flex flex-wrap gap-3">
        <button type="button" className={primary} onClick={() => addRoutine(recommended)}>Добавить схему в корзину</button>
        <button type="button" className={secondary} onClick={() => { setAnswers([]); move(0) }}>Пройти ещё раз</button>
      </div>
      <a href="#catalog" onClick={close} className="inline-flex min-h-11 items-center text-sm text-olive underline">Смотреть каталог</a>
    </div>
  )
  return (
    <form onSubmit={(event) => { event.preventDefault(); if (answers[step] !== undefined) move(step + 1) }} className="space-y-5">
      <div>
        <p className="mb-2 text-sm text-muted">Вопрос {step + 1} из {questions.length}</p>
        <h3 id={`question-${step}`} ref={stepHeading} tabIndex={-1} className="font-display text-3xl font-medium">{question.title}</h3>
      </div>
      <fieldset key={step} aria-labelledby={`question-${step}`} className="space-y-2">
        {question.answers.map((answer, index) => (
          <label key={answer} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-line px-4 py-3 text-sm has-checked:border-olive has-checked:bg-paper hover:bg-paper">
            <input type="radio" className="size-4 accent-olive" name={`answer-${step}`} checked={answers[step] === index}
              onChange={() => setAnswers((previous) => { const next = [...previous]; next[step] = index; return next })} />
            {answer}
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap justify-end gap-3">
        {step > 0 && <button type="button" className={secondary} onClick={() => move(step - 1)}>Назад</button>}
        <button type="submit" className={primary} disabled={answers[step] === undefined}>{step === questions.length - 1 ? 'Показать мой уход' : 'Далее'}</button>
      </div>
    </form>
  )
}

type View = { type: 'cart' | 'quiz' } | { type: 'product'; index: number } | { type: 'info'; index: number }

export default function App() {
  const [view, setView] = useState<View | null>(null)
  const [quantities, setQuantities] = useState(() => products.map(() => 0))
  const [recent, setRecent] = useState<number | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const count = quantities.reduce((sum, n) => sum + n, 0)
  const total = quantities.reduce((sum, n, index) => sum + n * products[index].price, 0)
  const close = () => setView(null)
  const openQuiz = () => setView({ type: 'quiz' })
  useEffect(() => () => clearTimeout(timer.current), [])

  function changeQuantity(index: number, delta: number) {
    setQuantities((previous) => previous.map((n, i) => i === index ? Math.max(0, n + delta) : n))
    if (delta > 0) {
      clearTimeout(timer.current)
      setRecent(index)
      setAnnouncement(`В корзину добавлен товар: ${products[index].name}.`)
      timer.current = setTimeout(() => { setRecent(null); setAnnouncement('') }, 1700)
    }
  }

  function addRoutine(indices: number[]) {
    setQuantities((previous) => previous.map((n, index) => n + Number(indices.includes(index))))
    setView({ type: 'cart' })
  }

  const selected = view?.type === 'product' ? products[view.index] : null
  return (
    <div id="top" lang="ru">
      <header className={ruled}>
        <div className={`${shell} grid grid-cols-2 items-center gap-x-4 gap-y-1 py-2 sm:py-3.5 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-6`}>
          <a href="#top" className="justify-self-start font-display text-[30px] leading-9 font-medium tracking-[0.75px]">SOREL</a>
          <nav aria-label="Основная навигация" className="order-3 col-span-2 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-8 lg:order-none lg:col-span-1">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center font-ui text-sm leading-5 font-medium tracking-[0.2px] text-muted hover:text-ink hover:underline">{label}</a>)}
          </nav>
          <button type="button" onClick={() => setView({ type: 'cart' })} aria-haspopup="dialog" aria-label={`Корзина: ${count} шт.`}
            className="flex min-h-11 items-center gap-2 justify-self-end rounded-md border border-line bg-cream px-4 font-ui text-sm leading-5 font-medium tracking-[0.2px] hover:bg-stone">
            <img alt="" src={`${assets}f9bc19f5c8b095a7.svg`} width="18" height="18" />
            Корзина <span className="grid h-5 min-w-5 place-items-center rounded-sm bg-olive px-1.5 text-xs leading-4 tracking-[0.4px] text-paper">{count}</span>
          </button>
        </div>
      </header>
      <main>
        <section className={ruled}>
          <div className={`${shell} ${sectionSpace} grid items-center gap-8 md:grid-cols-2`}>
            <div className="space-y-6">
              <p className={eyebrow}>ЕЖЕДНЕВНЫЙ БОТАНИЧЕСКИЙ УХОД</p>
              <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.0625] font-medium tracking-[-0.5px]">Чистые формулы<br />для спокойной и<br />здоровой кожи</h1>
              <p className="text-lg leading-7 text-muted">Базовая линейка из четырёх средств с мягкими растительными активами, поддерживающая естественный барьер кожи каждый день.</p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button type="button" onClick={openQuiz} aria-haspopup="dialog" className={primary}>Подобрать уход</button>
                <a href="#catalog" className={secondary}>Смотреть каталог</a>
              </div>
            </div>
            <div className="rounded-lg bg-stone p-3 sm:p-6">
              <Photo image="3f587d21fd26988a.png" alt="Минималистичные флаконы средств по уходу за кожей SOREL на натуральном камне" className="aspect-[592/560] max-h-[560px] w-full rounded-md object-cover" eager />
            </div>
          </div>
        </section>
        <section id="benefits" className={`${ruled} bg-cream`}>
          <div className={`${shell} ${sectionSpace} space-y-8`}>
            <div className="grid items-end gap-4 md:grid-cols-2 md:gap-6">
              <h2 className={heading}>Философия<br />бережного действия</h2>
              <p className={`${bodyCopy} max-w-[570px]`}>Мы убрали всё лишнее, чтобы оставить только рабочие концентрации активных компонентов в комфортных текстурах.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {advantages.map(([icon, title, text]) => (
                <article key={title} className="space-y-2 border-t border-line pt-6 xl:min-h-[167px]">
                  <img src={assets + icon} alt="" width="24" height="24" />
                  <h3 className="font-display-strong text-2xl leading-[30px] font-semibold">{title}</h3>
                  <p className={bodyCopy}>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="catalog" className={ruled}>
          <div className={`${shell} ${sectionSpace} space-y-8`}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1">
                <p className={eyebrow}>БАЗОВАЯ СИСТЕМА ИЗ 4 ШАГОВ</p>
                <h2 className={heading}>Каталог средств</h2>
              </div>
              <p className="text-[13px] leading-5 text-muted">Подходят для утреннего и вечернего ритуала ухода</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => <ProductCard key={product.name} product={product} onDetails={() => setView({ type: 'product', index })} onAdd={() => changeQuantity(index, 1)} added={recent === index} />)}
            </div>
          </div>
        </section>
        <section id="about" className={`${ruled} bg-cream`}>
          <div className={`${shell} ${sectionSpace} grid items-center gap-8 md:grid-cols-12 md:gap-x-8`}>
            <Photo image="6976e78139f3ecf2.png" alt="Ингредиенты и лабораторная посуда бренда SOREL на светлом льне" className="aspect-[528/396] w-full rounded-lg bg-stone object-cover md:col-span-5" />
            <div className="space-y-6 md:col-span-6 md:col-start-7">
              <p className={eyebrow}>О БРЕНДЕ</p>
              <h2 className={heading}>Уход как тихий ежедневный ритуал</h2>
              <p className={bodyCopy}>SOREL родился из желания сократить полку в ванной до четырёх понятных средств, которые действительно работают вместе. Вместо десятка противоречивых баночек мы создаём спокойные базовые формулы с акцентом на восстановление и комфорт.</p>
              <p className={bodyCopy}>Каждая партия разрабатывается совместно с дерматологами и проходит проверку на чувствительной коже. Мы ценим прозрачность состава и уважаем естественный ритм обновления кожи.</p>
              <dl className="grid grid-cols-3 gap-2 border-t border-line pt-4 sm:gap-4">
                {stats.map(([value, label]) => <div key={value} className="min-w-0 space-y-1"><dt className="font-display text-[30px] leading-9 font-medium">{value}</dt><dd className="text-[13px] leading-5 break-words text-muted">{label}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>
        <section className={`${ruled} bg-stone`}>
          <div className={`${shell} ${sectionSpace} grid items-center gap-6 lg:grid-cols-12`}>
            <div className="space-y-4 lg:col-span-7">
              <h2 className={heading}>Не знаете, с чего начать?</h2>
              <p className="max-w-[714px] text-lg leading-7 text-muted">Ответьте на три вопроса о состоянии кожи и получите персональную схему из средств каталога или изучите линейку самостоятельно.</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
              <button type="button" onClick={openQuiz} aria-haspopup="dialog" className={primary}>Выбрать свой уход</button>
              <a href="#catalog" className={`${secondary} bg-cream`}>Смотреть каталог</a>
            </div>
          </div>
        </section>
      </main>
      <footer id="contacts" className="bg-ink text-paper">
        <div className={`${shell} ${sectionSpace}`}>
          <div className="grid gap-8 border-b border-[#a49a89] pb-8 sm:grid-cols-2 lg:grid-cols-[4fr_3fr_2fr_3fr] lg:gap-6">
            <div className="space-y-4">
              <a href="#top" className="font-display text-[30px] leading-9 font-medium">SOREL</a>
              <p className="max-w-[320px] text-[13px] leading-5 text-stone">Минималистичный уход за кожей с фокусом на мягкое очищение, увлажнение и ежедневную защиту от солнца.</p>
            </div>
            <div className="space-y-2 text-[13px] leading-5">
              <h2 className={`${eyebrow} mb-3 text-stone`}>Контакты</h2>
              <a className="block w-fit hover:underline" href="mailto:hello@sorel-skin.ru">hello@sorel-skin.ru</a>
              <a className="block w-fit hover:underline" href="tel:+74950123456">+7 (495) 012-34-56</a>
              <p className="text-stone">Москва, ул. Малая Бронная, 18</p>
            </div>
            <div className="space-y-2 text-[13px] leading-5">
              <h2 className={`${eyebrow} mb-3 text-stone`}>Соцсети</h2>
              {socials.map((name, index) => <button type="button" key={name} onClick={() => setView({ type: 'info', index: information.length + index })} className="block text-left hover:underline">{name}</button>)}
            </div>
            <div className="space-y-2 text-[13px] leading-5">
              <h2 className={`${eyebrow} mb-3 text-stone`}>Информация</h2>
              {information.map(([title], index) => <button type="button" key={title} onClick={() => setView({ type: 'info', index })} className="block text-left hover:underline">{title}</button>)}
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-2 pt-6 text-[13px] leading-5 text-stone">
            <p>© 2026 SOREL. Учебный макет лендинга.</p><p>Цены носят условный характер.</p>
          </div>
        </div>
      </footer>
      <p role="status" className="sr-only">{announcement}</p>
      {view?.type === 'product' && selected && (
        <Modal title={selected.name} onClose={close}>
          <div className="grid items-start gap-5 sm:grid-cols-[2fr_3fr]">
            <Photo key={selected.image} image={selected.image} alt={selected.alt} className="aspect-[3/4] w-full max-w-[240px] rounded-md object-cover" />
            <div className="space-y-4">
              <p className={bodyCopy}>{selected.description}</p>
              <div><h3 className="font-ui text-sm font-medium">Как использовать</h3><p className={bodyCopy}>{selected.use}</p></div>
              <p className="text-lg">{rubles(selected.price)}</p>
              <button type="button" className={primary} onClick={() => changeQuantity(view.index, 1)}>{recent === view.index ? 'Добавлено ✓' : 'Добавить в корзину'}</button>
              {quantities[view.index] > 0 && <button type="button" className="block min-h-11 text-sm text-olive underline" onClick={() => setView({ type: 'cart' })}>Перейти в корзину</button>}
            </div>
          </div>
        </Modal>
      )}
      {view?.type === 'quiz' && <Modal title="Подобрать уход" onClose={close}><RoutineQuiz addRoutine={addRoutine} close={close} /></Modal>}
      {view?.type === 'cart' && (
        <Modal title="Корзина" onClose={close} drawer>
          {count === 0 ? <div className="space-y-5"><p className={bodyCopy}>В корзине пока ничего нет.</p><a className={primary} href="#catalog" onClick={close}>Смотреть каталог</a></div> :
            <>
              <ul className="divide-y divide-line border-y border-line">
                {products.map((product, index) => quantities[index] > 0 && <li key={product.name} className="flex items-start gap-4 py-4">
                  <Photo image={product.image} alt={product.alt} className="h-20 w-15 shrink-0 rounded-sm object-cover" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <h3 className="font-ui text-sm font-medium">{product.name}</h3>
                    <p className="text-sm">{rubles(product.price * quantities[index])}</p>
                    <div className="flex items-center gap-3">
                      <button type="button" className={iconButton} aria-label={`Уменьшить количество: ${product.name}`} onClick={() => { if (quantities[index] === 1) document.querySelector<HTMLButtonElement>('#close-cart')?.focus(); changeQuantity(index, -1) }}>−</button>
                      <span aria-label="Количество" className="min-w-4 text-center text-sm">{quantities[index]}</span>
                      <button type="button" className={iconButton} aria-label={`Увеличить количество: ${product.name}`} onClick={() => changeQuantity(index, 1)}>+</button>
                    </div>
                  </div>
                </li>)}
              </ul>
              <div className="my-5 flex items-center justify-between gap-4 text-lg" aria-live="polite"><span>Итого</span><span>{rubles(total)}</span></div>
              <p className={`${bodyCopy} mb-4`}>Это учебный макет. Товары не сохраняются после перезагрузки, а оформление заказа недоступно.</p>
              <button type="button" className={`${primary} w-full`} onClick={close}>Продолжить просмотр</button>
            </>
          }
        </Modal>
      )}
      {view?.type === 'info' && <Modal title={information[view.index]?.[0] ?? socials[view.index - information.length]} onClose={close}><p className={bodyCopy}>{information[view.index]?.[1] ?? 'Ссылка на профиль не указана в учебном макете.'}</p></Modal>}
    </div>
  )
}
