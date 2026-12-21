import { g, Head, Pen, Pivot, Shoe } from './parts'

/** The designer, front view, drawing with a glowing pen. Hero coordinates: feet at (722, 694), pen tip at (528, 297). */
function Designer() {
  return (
    <>
      <ellipse cx="722" cy="694" rx="150" ry="20" fill={g('shadow')} />
      <rect x="664" y="600" width="25" height="40" fill={g('skin')} />
      <rect x="734" y="600" width="25" height="40" fill={g('skin')} />
      <Shoe x={650} y={637} />
      <Shoe x={764} y={638} flip />
      <path d="M648 420H716L702 600H632Z" fill={g('pants')} />
      <path d="M708 420H774L787 600H716Z" fill={g('pants')} />
      <path d="M711 440L709 590" stroke="#cf86ae" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
      <rect x="628" y="591" width="77" height="30" rx="11" fill={g('pants')} />
      <rect x="712" y="591" width="77" height="30" rx="11" fill={g('pants')} />
      <path d="M636 594H698M720 594H781" stroke="#d58fb4" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />

      <g className="il-breathe">
        {/* Resting arm */}
        <Pivot x={764} y={290} a="il-arm-rest">
          <path d="M806 434C802 452 806 464 812 470C808 480 814 490 822 486C832 480 836 456 830 432Z" fill={g('skin')} />
          <path d="M812 470C815 462 816 456 815 450" fill="none" stroke="#b97650" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <path d="M744 266C784 278 806 318 820 354C830 380 835 398 832 414L797 432C784 410 768 380 760 344Z" fill={g('hoodie')} />
          <rect x="792" y="408" width="44" height="25" rx="11" fill={g('hoodie')} transform="rotate(-18 814 420)" />
        </Pivot>

        <path d="M676 262C656 270 652 290 650 318C646 350 634 380 636 408C637 424 644 434 656 434H764C776 434 780 424 779 408C780 370 772 330 768 300C764 276 756 266 740 262Z" fill={g('hoodie')} />
        <path d="M640 417Q708 424 778 417" fill="none" stroke="#8c75c9" strokeWidth="2" opacity="0.4" />
        <path d="M671 357H738C740 376 750 388 760 394C760 408 752 415 742 415H662C654 415 651 408 652 398C664 388 670 374 671 357Z" fill="#c9b8f5" stroke="#9d87d8" strokeOpacity="0.55" strokeWidth="2" />
        <path d="M762 304C768 330 772 360 777 386" fill="none" stroke="#8c75c9" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
        <path d="M674 258C678 246 740 246 750 258C744 270 722 268 712 276C700 268 682 270 674 258Z" fill="#8d79c6" />
        <path d="M697 238H724V262Q711 274 697 262Z" fill="#d38f67" />
        <path d="M670 262C668 250 680 249 688 252C692 264 704 270 712 272C722 268 732 262 736 251C746 249 754 254 751 264C742 276 722 272 712 281C700 272 678 276 670 262Z" fill={g('hoodie')} />
        <path d="M698 272C694 286 695 298 694 307M715 272C717 286 716 298 716 307" fill="none" stroke="#f6f1ff" strokeWidth="4" strokeLinecap="round" />
        <Head />

        {/* Drawing arm */}
        <Pivot x={660} y={290} a="il-arm-draw">
          <path d="M672 266C644 278 630 298 618 312L592 280L558 300C564 322 580 346 602 353C624 358 640 350 654 340C664 320 672 296 672 266Z" fill={g('hoodie')} />
          <path d="M618 312C614 318 612 326 614 334" fill="none" stroke="#8c75c9" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
          <path d="M560 284C548 272 540 256 544 246C550 236 566 238 576 246C588 254 590 268 586 276Z" fill={g('skin')} />
          <rect x="553" y="270" width="45" height="22" rx="10" fill={g('hoodie')} transform="rotate(-28 575 281)" />
          <g transform="translate(528 297) rotate(-47)">
            <Pen />
          </g>
          <path d="M546 251Q552 243 562 250M544 260Q551 252 562 259M547 269Q554 262 563 267" fill="none" stroke="#e8a87d" strokeWidth="9" strokeLinecap="round" />
          <path d="M548 255Q554 250 561 254M548 264Q554 259 561 263" fill="none" stroke="#c07e58" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
          <circle className="il-tip" cx="528" cy="297" r="6" fill="#fff" />
        </Pivot>
      </g>
    </>
  )
}

export default Designer
