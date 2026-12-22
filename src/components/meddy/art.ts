/**
 * Mrs Meddy, traced from the logo and split into the parts that can move.
 * Coordinates are the logo's own (1024 x 1024), so every part lines up with it.
 * These are the only drawings on the site that use the logo's colours.
 */
export const INK = "#22606F";

const hairBack = `
  <path class="m-hair" d="M330 421L304 421.5C270 416 254 382 263.5 350.5C266 342 271 336 277 329.5C271 322 266 316 263 308C253 282 262 251 283 235C289 230 296 227 303 224
    C303 214 302.5 206 305.4 196.5C314 166.5 341 145 371.5 142.1C381 141.2 389 143 398 144C401 137 405.5 130.5 411 124.5C436 95.5 481 87 515 100.8C529 106.3 538.5 116 548 123
    C556 119 565 115.8 575 114.2C607 109 643 121.5 657 153.5C660.5 161 661.7 169 663 177C671 177 679 178.5 687 181.7C715 193 727.5 222 725 251.5C724 261 720 269 717 277
    C721 281.5 724 286 726.5 290.5C739 315 727 343 704.5 357L650 420Z"/>`;

const earR = `<g class="m-earR"><path class="m-skin" d="M660 346L672 346C718 344 717 407 679 419.5L660 419.5Z"/><path class="m-line" d="M671 346C718 344 717 407 678 419.5"/></g>`;

const face = `
  <path class="m-fill-skin" d="M386 318L388 292C420 225 480 190 536 192C600 196 650 250 661 303C664 315 665 329 666 338C671 376 676.5 420 664.4 458.3C636 550 500 558 429.5 512.5C393 487 395 474 381 448L374 376C381 357 385 340 386 318Z"/>
  <path class="m-line" d="M386 298L386 314C385 340 381 357 374.5 375"/>
  <path class="m-line" d="M382 449C395 474 393 487 429.5 512.5C500 558 636 550 664.4 458.3C676.5 420 671 376 666 338C665 329 664 315 661 303L657 288"/>`;

const earL = `<g class="m-earL">
  <path class="m-fill-skin" d="M374 376C366 370 360 364 349 364C313 364 307 409 319 432C333 459 361 461 383 449L398 440L392 380Z"/>
  <path class="m-line" d="M374.5 376C366 370 360 364 349 364C313 364 307 409 319 432C333 459 361 461 383 449.5"/>
  <path class="m-mark" d="M344.5 398.5C356 398 362 407 362.5 420"/></g>`;

const fringe = `<g class="m-fringe">
  <path class="m-fill-hair" d="M355 316C366 316 377 320 390 315.5C415 306.5 423 281 430.5 257C437 259 445 263 452 264.8C482 271.5 513 258 528 233C534 222 533 210 536 203C539 210 541 214.5 545 220C560 241 580 251.5 603 252.5C614 253 622 248 626 251C636 277 648 293 666 300.5L684 300C700 250 640 190 536 180C440 180 340 230 336 300Z"/>
  <path class="m-line" d="M355.5 316C366 316 377 320 390 315.5C415 306.5 423 281 431 257C437 259 445 263 452 264.8C482 271.5 513 258 528 233C534 222 533 210 536 203.5C539 210 541 214.5 545 220C560 241 580 251.5 603 252.5C614 253 622 247.5 631 245.8"/>
  <path class="m-line" d="M625 252C636 277 648 294 666 301L671 301.4"/></g>`;

const features = `
  <g class="m-brows"><path class="m-mark m-browL" d="M445.5 314.5C455 299.5 470 294.5 488 299.5"/><path class="m-mark m-browR" d="M579.5 293.5C594 286 609 290.5 620 303.5"/></g>
  <g class="m-blush"><ellipse cx="438" cy="436" rx="23" ry="13"/><ellipse cx="630" cy="430" rx="19" ry="12"/></g>
  <g class="m-glasses">
    <path class="m-armGL" d="M386 364L431 370"/><path class="m-armGR" d="M641 369L662 364" opacity="0"/><path d="M524 364.5C533 357.5 546 356.5 557 360.5"/>
    <ellipse cx="478.4" cy="374.5" rx="43.3" ry="40.7"/><ellipse cx="600.5" cy="369" rx="41.2" ry="40"/></g>
  <g class="m-eyes">
    <g class="m-shut"><path class="m-mark" d="M463.5 381C465 357.5 494 356.5 496.5 380"/><path class="m-mark" d="M583.5 375.5C585 352 613 351.5 615.5 375"/></g>
    <g class="m-open"><g opacity="0"><ellipse cx="480" cy="373" rx="17" ry="20.4"/><circle cx="486.8" cy="364.5" r="5.8"/></g><g opacity="0"><ellipse cx="599.5" cy="368" rx="17" ry="20.4"/><circle cx="606.3" cy="359.5" r="5.8"/></g></g></g>
  <g class="m-mouth">
    <path class="m-mouth-in" d="M491 434C515 450.5 561 450.5 583 435C585 440 585 445 583.5 449C572 476 559 489 539 489C513 489 496 470 486.5 447C486 442 488 437 491 434Z"/>
    <path class="m-tongue" d="M509.9 462.5C520.1 476.6 532.2 483 548.8 475.4C541.2 458 521.1 457.6 509.9 462.5Z"/>
    <path class="m-mark" d="M477 456.5C479 446 484 437 492 432"/><path class="m-mark" d="M582 434C588 439 591.5 446 592.5 453.5"/></g>
  <path class="m-mark m-nose" d="M550 386C579 385.5 579 421 543.5 422.3"/>`;

const head = `<g class="m-head"><g class="m-hairBack">${hairBack}</g>${earR}<g class="m-face">${face}</g>${earL}${fringe}<g class="m-features">${features}</g></g>`;

const torso = `<g class="m-torso">
  <path class="m-fill-pink" d="M440 500C400 510 372 520 350 536L350 800L690 800C715 770 728 730 728 690L728 590C715 569 700 557 682 546.5C668 537 650 527 628 520L560 500Z"/>
  <path class="m-line" d="M682 546.5C700 557 715 569 727 588L728 640"/>
  <path class="m-blue m-apron" d="M330 780L682 780L691 840L690 900L330 900Z"/>
  <path class="m-blue" d="M405 516C405 545 409 575 405 640L452 640C452 600 449 550 440 503Z"/>
  <path class="m-blue" d="M588 506C591 545 597 580 603 640L650 640C640 590 632 555 620 517Z"/>
  <path class="m-line" d="M404 517C425 509 450 500 474 490M566 495C590 505 622 516 645 526C660 533 672 540 684 548"/>
  <path fill="${INK}" d="M470 505L600 505L586 540L552 540L528 570L500 542L462 536Z"/>
  <path class="m-collar" d="M516.5 562C510 557.7 497.4 546 492 543C485 539 458 533.4 450.6 532.4C453.7 569.6 489.5 608 516.5 562Z"/>
  <path class="m-collar" d="M538 561.6C560.8 600 591.5 576 583 539C558.4 539.6 557 549.7 538 561.6Z"/>
  <path fill="#EFE6D8" d="M511 545C519 553 533 553 541 545Z"/>
</g>`;

const sleeveR = `<path class="m-pink m-sleeveR" d="M724 562L728 660L731 712C850 713.5 843 588 797 512C785 545 765 562 724 562Z"/>`;

const bowlBody = `<g class="m-bowlBody"><path class="m-steel" d="M360 684C364 774 440 850 552 850C650 850 735 772 735 684Z"/>
  <path fill="#fff" d="M651.7 706L683 699L681 721C677 767 655 802 635 823L617.5 823.7C641 797 651.7 755 651.7 706Z"/></g>`;

const armL = `<g class="m-armL">
  <path class="m-pink" d="M404 517C308 541 221 684 273 772C306 828 384 847 455 846.5L462 768C438 752 392 729 368 720L372 690L400 650L405 600Z"/>
  <path class="m-crease" d="M332 706C347 706 360 712 372 721"/><path class="m-crease" d="M328 729C342 722 356 720 372 722"/>
</g>`;

const handL = `<g class="m-handL">
  <path class="m-skin2" d="M461 765C470 763 473 757 481 752.5C491 747 503 744 510 740.5C520 735 531 742 526.5 754C523 762 515 765 510 771.5C530 778 552 771 568 773C582 775 583 787 577 794C590 794 590 808 583 813.5C580 817 577 818.5 574 819.5C581 826 574 836 565 841C561 844 556 847 552 850C530 861 468 853 452 840C442 815 449 786 461 765Z"/>
  <path class="m-finger" d="M530.5 803.3C545 805 562 799 577 793.5"/><path class="m-finger" d="M531 822C546 825 562 818.5 575 818.5"/><path class="m-finger" d="M525 840.5C540 844 555 839.5 566 838"/>
</g>`;

const bowlTop = `<g class="m-bowlTop">
  <path class="m-rim" d="M380 703.8C410 720.5 448 725.8 481.7 728.6C553 734.5 632 725.6 697 696.7C714 689 746.7 673 745.7 649C744.7 623 697 610 679.5 608.3C650 603.5 620 601 589 600C535 596 465 607 415 625.5C395 632.5 368 642.5 358 663C347 685 367 696.5 380 703.8Z"/>
  <path class="m-inside" d="M406 643C391 644 357 671 391.5 691.5C431 714 501 717 545 713.5C599 709 656 702 703 675.5C746 651 714 627.5 698.5 626.8C660 612 600 608 570 608.5C510 609.5 450 623 406 643Z"/>
  <path fill="#fff" d="M445 626L468 621.5L471 646L449 651.7Z"/>
  <g class="m-batter">
    <path class="m-cream" d="M389.5 687.5C411 657 452 650.5 487 647.5C496 646.8 504 648 512.5 647.3C530 645.5 545 636 561.5 633.5C580 629 600 631 620 634.5C640 637 656 638 672.5 641.5C690 645.5 702 652 714 664C690 688 650 702 545 713.5C470 716 412 706 389.5 687.5Z"/>
    <path class="m-shine" d="M424.5 682.5C437 672 460 666 481 665M499 663.3L505 662.9"/>
    <g class="m-swirl"><path d="M550 663.5C518 665 515 695 570 698"/><path d="M673 666C672 680 655 687 632 691"/></g>
  </g>
  <path class="m-rimline" d="M406 643C391 644 357 671 391.5 691.5C431 714 501 717 545 713.5C599 709 656 702 703 675.5C746 651 714 627.5 698.5 626.8"/>
</g>`;

const whisk = `<g class="m-whisk">
  <g class="m-wires"><path d="M684 552C640 575 585 610 566 648C558 666 562 676 566 681"/><path d="M684 552C650 585 600 612 580 650C572 668 575 678 580 683"/><path d="M685 553C664 588 632 610 606 648C596 664 590 676 586 683"/>
    <path d="M686 554C678 590 655 618 636 650C626 664 616 673 608 679"/><path d="M687 554C686 592 672 622 657 652C650 666 645 672 640 676"/><path d="M688 554C692 590 680 630 671 652C665 666 657 672 650 675"/>
    <path d="M561 678.5C566 682 575 684 585 684C600 684 606 678 625 677C642 676.5 655 676 664 664"/></g>
  <path class="m-neck" d="M677 551L689 560"/>
  <path class="m-steelbar" d="M764.5 415.5C774 402 797 413 790 432L701 561L675.5 543Z"/>
  <path fill="#fff" d="M770 424C774 419 779 418 783 421L693 547L686 542Z"/>
</g>`;

const handR = `<g class="m-handR">
  <path class="m-skin2" d="M680 521C672 500 677 482 690 481C688 466 697 456 707 456.5C711 441 746 440 770 463C789 481 794 515 783 537C774 553 754 566 740 562C731 559 724 556 719 550C712 542 712 532 706 527C698 520.5 690 524 680 521Z"/>
  <path class="m-finger" d="M699 469C708 463.5 722 468.5 734.5 472.6"/><path class="m-finger" d="M685 494C694 487.5 706 493.5 718.5 497.4"/>
</g>`;

const motion = `<g class="m-motion"><path d="M728.5 402.5C734 392 744 385 755 382"/><path d="M736.5 417C741 405 754 395 769 393.5"/><path d="M803 457.5C809 467 811 480 810.5 492"/><path d="M816 448.5C822.5 458 826 470 825.5 483"/></g>`;


/* Without the bowl: an apron bib, and an open hand for waving. */
const bib = `<path class="m-blue" d="M396 640C480 628 575 628 660 640L672 900L384 900Z"/><path class="m-line" style="stroke-width:9" d="M452 742C500 736 560 736 606 742L600 900M452 742L458 900"/>`;
const wave = (() => { const f: [string, number][] = [['M706 494L688 436', 29], ['M728 482L720 414', 30], ['M752 482L756 414', 30], ['M774 494L790 440', 28], ['M700 530L664 506', 28]], palm = 'M702 500C722 480 760 480 778 502C790 530 776 566 740 566C706 566 694 530 702 500Z';
  return `<g class="m-wave">${f.map(([d, w]) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 24}"/>`).join('')}<path d="${palm}" fill="${INK}" stroke="${INK}" stroke-width="24"/>${f.map(([d, w]) => `<path d="${d}" fill="none" stroke="#FDCA9F" stroke-width="${w}"/>`).join('')}<path d="${palm}" fill="#FDCA9F"/><path class="m-finger" d="M717 486L716 474M741 482L741 468M765 487L767 475"/></g>`; })();

/* The batter seen as a turning surface: three spiral arms on a flat disc, tipped back to lie in the bowl. */
const batterEdge = bowlTop.match(/class="m-cream" d="([^"]+)"/)![1];
const vortex = (clip: string) => {
  const arm = (from: number) =>
    Array.from({ length: 30 }, (_, i) => {
      const t = i / 29;
      const a = from + t * Math.PI * 1.75;
      const r = 16 + t * 150;
      return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
    }).join("");
  return `<clipPath id="${clip}-batter"><path d="${batterEdge}"/></clipPath><g clip-path="url(#${clip}-batter)"><g transform="translate(556 676) scale(1 .26)"><g class="m-vortex" fill="none">
    <circle r="185" fill="#fcdd9e"/><path d="${arm(0)}" stroke="#f1bb4e" stroke-width="22"/><path d="${arm(2.1)}" stroke="#fff6df" stroke-width="16"/><path d="${arm(4.2)}" stroke="#f1bb4e" stroke-width="22"/>
  </g></g></g><path d="${batterEdge}" fill="none" stroke="${INK}" stroke-width="9"/>`;
};
/** Stirring in earnest: the whole surface of the batter goes round with the whisk. */
const mixing = (clip: string) =>
  stirring(clip).replace(/<g class="m-batter">[\s\S]*?<\/g>\s*<\/g>/, vortex(clip));

/** Everything she needs to stir, back to front. */
const stirring = (clip: string) =>
  `<g clip-path="url(#${clip})">${torso}</g>${sleeveR}${head}${bowlBody}${armL}${bowlTop}${whisk}${handR}${handL}${motion}`;

export { mixing };
export const parts = { head, torso, sleeveR, bowlBody, armL, handL, bowlTop, whisk, handR, motion, bib, wave };
export { stirring };
