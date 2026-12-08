// Aba logo. Mark on the light page: Nana's glow composition mirrored with the opposite-light rule
// (render = mix(page colour, glow, her light map) in OKLab): a #161512 ink crest and halo on #f4f2ec, the body melting
// into the page, so the square itself is invisible. Made by brand-output/every-bg/adaptive_logo.py ("#f4f2ec" --glow "#161512"):
// public/brand/aba-mark-paper-136/272.png. It is drawn larger than its layout box so the crest sits on the wordmark baseline.
// On dark (the menu overlay) her original is shown as is, square, so her dark field melts into the overlay: aba-mark-night-*.png.
// Favicons and app icons stay her original image (a self-contained dark tile reads best at 16px in any browser tab).
// Wordmark: uppercase ABA after Nana's reference (ref-ABA-clean.jpg): an original geometric construction (heavy, wide,
// flat-topped A whose crossbar stops short of the right leg). Drawn from scratch with shapely in
// abaxvi-site/wordmark-ABA/build.py; the viewBox is exactly the cap height, so CSS sets its height as the cap height.
const WORDMARK = "M639.1 770.0 L368.9 770.0 L270.0 1000.0 L0.0 1000.0 L430.0 0.0 L630.0 0.0 L1060.0 1000.0 L790.0 1000.0 L530.0 395.3 L442.0 600.0 L566.0 600.0ZM1327.0 0.0 L1481.9 0.0 L1509.2 0.1 L1525.3 0.3 L1538.8 0.6 L1550.7 1.1 L1561.7 1.8 L1572.0 2.6 L1581.6 3.5 L1590.8 4.6 L1599.5 5.8 L1607.9 7.2 L1616.0 8.7 L1623.7 10.3 L1631.2 12.1 L1638.5 14.1 L1645.5 16.1 L1652.2 18.4 L1658.8 20.7 L1665.2 23.2 L1671.3 25.9 L1677.3 28.7 L1683.1 31.7 L1688.8 34.7 L1694.2 38.0 L1699.5 41.4 L1704.7 44.9 L1709.7 48.6 L1714.5 52.4 L1719.1 56.4 L1723.6 60.5 L1728.0 64.8 L1732.2 69.2 L1736.2 73.8 L1740.1 78.5 L1743.9 83.4 L1747.5 88.5 L1750.9 93.7 L1754.3 99.1 L1757.4 104.6 L1760.4 110.3 L1763.3 116.2 L1766.0 122.3 L1768.6 128.6 L1771.1 135.1 L1773.4 141.7 L1775.5 148.6 L1777.5 155.7 L1779.4 163.1 L1781.1 170.7 L1782.7 178.6 L1784.1 186.8 L1785.4 195.4 L1786.6 204.3 L1787.6 213.7 L1788.4 223.7 L1789.1 234.3 L1789.7 245.7 L1790.2 258.4 L1790.4 272.9 L1790.6 291.5 L1790.6 326.0 L1790.4 344.6 L1790.2 359.1 L1789.7 371.8 L1789.1 383.2 L1788.4 393.8 L1787.6 403.8 L1786.6 413.2 L1785.4 422.1 L1784.1 430.7 L1782.7 438.9 L1781.1 446.8 L1779.4 454.4 L1777.5 461.8 L1777.2 462.9 L1778.8 463.5 L1784.3 465.9 L1789.7 468.4 L1795.0 471.1 L1800.1 473.9 L1805.0 476.8 L1809.8 479.9 L1814.4 483.0 L1818.9 486.4 L1823.3 489.8 L1827.5 493.4 L1831.5 497.1 L1835.5 501.0 L1839.3 505.0 L1842.9 509.1 L1846.4 513.4 L1849.8 517.8 L1853.1 522.4 L1856.2 527.1 L1859.2 531.9 L1862.0 536.9 L1864.8 542.1 L1867.4 547.4 L1869.8 552.9 L1872.2 558.6 L1874.4 564.4 L1876.4 570.5 L1878.4 576.7 L1880.2 583.1 L1881.9 589.7 L1883.4 596.6 L1884.9 603.8 L1886.2 611.2 L1887.3 618.9 L1888.4 627.0 L1889.3 635.5 L1890.0 644.4 L1890.7 654.0 L1891.2 664.3 L1891.6 675.7 L1891.9 688.9 L1892.0 705.7 L1892.0 736.8 L1891.9 753.6 L1891.6 766.8 L1891.2 778.2 L1890.7 788.5 L1890.0 798.1 L1889.3 807.0 L1888.4 815.5 L1887.3 823.6 L1886.2 831.3 L1884.9 838.7 L1883.4 845.9 L1881.9 852.8 L1880.2 859.4 L1878.4 865.8 L1876.4 872.0 L1874.4 878.1 L1872.2 883.9 L1869.8 889.6 L1867.4 895.1 L1864.8 900.4 L1862.0 905.6 L1859.2 910.6 L1856.2 915.4 L1853.1 920.1 L1849.8 924.7 L1846.4 929.1 L1842.9 933.4 L1839.3 937.5 L1835.5 941.5 L1831.5 945.4 L1827.5 949.1 L1823.3 952.7 L1818.9 956.1 L1814.4 959.5 L1809.8 962.6 L1805.0 965.7 L1800.1 968.6 L1795.0 971.4 L1789.7 974.1 L1784.3 976.6 L1778.8 979.0 L1773.0 981.3 L1767.1 983.4 L1761.0 985.4 L1754.6 987.3 L1748.1 989.1 L1741.3 990.7 L1734.3 992.2 L1727.1 993.5 L1719.5 994.8 L1711.6 995.9 L1703.3 996.8 L1694.6 997.7 L1685.4 998.4 L1675.4 999.0 L1664.6 999.4 L1652.5 999.7 L1638.0 999.9 L1613.3 1000.0 L1327.0 1000.0 L1112.0 1000.0 L1112.0 617.5 L1112.0 442.5 L1112.0 0.0ZM1501.5 442.2 L1506.7 442.0 L1511.5 441.7 L1515.9 441.4 L1520.1 441.0 L1524.0 440.5 L1527.8 440.0 L1531.5 439.4 L1535.0 438.7 L1538.3 438.0 L1541.6 437.2 L1544.7 436.4 L1547.7 435.5 L1550.7 434.5 L1553.5 433.5 L1556.3 432.4 L1558.9 431.3 L1561.5 430.1 L1564.1 428.8 L1566.5 427.4 L1568.9 426.0 L1571.2 424.6 L1573.4 423.0 L1575.5 421.5 L1577.6 419.8 L1579.6 418.1 L1581.6 416.3 L1583.5 414.4 L1585.3 412.5 L1587.0 410.5 L1588.7 408.5 L1590.4 406.4 L1591.9 404.2 L1593.4 401.9 L1594.9 399.6 L1596.2 397.2 L1597.5 394.7 L1598.8 392.1 L1600.0 389.5 L1601.1 386.8 L1602.1 384.0 L1603.1 381.1 L1604.1 378.1 L1604.9 375.0 L1605.7 371.8 L1606.5 368.5 L1607.2 365.1 L1607.8 361.6 L1608.4 357.9 L1608.9 354.0 L1609.3 349.9 L1609.7 345.6 L1610.0 341.0 L1610.2 336.1 L1610.4 330.6 L1610.5 324.3 L1610.6 316.2 L1610.6 301.3 L1610.5 293.2 L1610.4 286.9 L1610.2 281.4 L1610.0 276.5 L1609.7 271.9 L1609.3 267.6 L1608.9 263.5 L1608.4 259.6 L1607.8 255.9 L1607.2 252.4 L1606.5 249.0 L1605.7 245.7 L1604.9 242.5 L1604.1 239.4 L1603.1 236.4 L1602.1 233.5 L1601.1 230.7 L1600.0 228.0 L1598.8 225.4 L1597.5 222.8 L1596.2 220.3 L1594.9 217.9 L1593.4 215.6 L1591.9 213.3 L1590.4 211.1 L1588.7 209.0 L1587.0 207.0 L1585.3 205.0 L1583.5 203.1 L1581.6 201.2 L1579.6 199.4 L1577.6 197.7 L1575.5 196.0 L1573.4 194.5 L1571.2 192.9 L1568.9 191.5 L1566.5 190.1 L1564.1 188.7 L1561.5 187.4 L1558.9 186.2 L1556.3 185.1 L1553.5 184.0 L1550.7 183.0 L1547.7 182.0 L1544.7 181.1 L1541.6 180.3 L1538.3 179.5 L1535.0 178.8 L1531.5 178.1 L1527.8 177.5 L1524.0 177.0 L1520.1 176.5 L1515.9 176.1 L1511.5 175.8 L1506.7 175.5 L1501.5 175.3 L1495.7 175.1 L1488.7 175.0 L1476.9 175.0 L1327.0 175.0 L1327.0 442.5 L1476.9 442.5 L1488.7 442.5 L1495.7 442.4ZM1622.8 824.9 L1627.4 824.8 L1631.4 824.6 L1635.1 824.4 L1638.5 824.1 L1641.8 823.8 L1644.9 823.5 L1647.8 823.0 L1650.6 822.6 L1653.3 822.1 L1655.9 821.5 L1658.4 820.9 L1660.9 820.3 L1663.2 819.6 L1665.5 818.8 L1667.7 818.0 L1669.9 817.2 L1671.9 816.3 L1673.9 815.4 L1675.9 814.4 L1677.8 813.3 L1679.6 812.2 L1681.4 811.1 L1683.1 809.9 L1684.8 808.7 L1686.4 807.4 L1688.0 806.1 L1689.5 804.7 L1691.0 803.2 L1692.4 801.7 L1693.7 800.2 L1695.0 798.6 L1696.3 797.0 L1697.5 795.3 L1698.7 793.5 L1699.8 791.7 L1700.8 789.8 L1701.9 787.9 L1702.8 785.9 L1703.7 783.9 L1704.6 781.8 L1705.4 779.6 L1706.2 777.4 L1706.9 775.1 L1707.6 772.7 L1708.2 770.2 L1708.8 767.6 L1709.3 765.0 L1709.8 762.2 L1710.3 759.3 L1710.6 756.3 L1711.0 753.2 L1711.3 749.8 L1711.5 746.3 L1711.7 742.4 L1711.8 738.2 L1711.9 733.3 L1712.0 727.0 L1712.0 715.5 L1711.9 709.2 L1711.8 704.3 L1711.7 700.1 L1711.5 696.2 L1711.3 692.7 L1711.0 689.3 L1710.6 686.2 L1710.3 683.2 L1709.8 680.3 L1709.3 677.5 L1708.8 674.9 L1708.2 672.3 L1707.6 669.8 L1706.9 667.4 L1706.2 665.1 L1705.4 662.9 L1704.6 660.7 L1703.7 658.6 L1702.8 656.6 L1701.9 654.6 L1700.8 652.7 L1699.8 650.8 L1698.7 649.0 L1697.5 647.2 L1696.3 645.5 L1695.0 643.9 L1693.7 642.3 L1692.4 640.8 L1691.0 639.3 L1689.5 637.8 L1688.0 636.4 L1686.4 635.1 L1684.8 633.8 L1683.1 632.6 L1681.4 631.4 L1679.6 630.3 L1677.8 629.2 L1675.9 628.1 L1673.9 627.1 L1671.9 626.2 L1669.9 625.3 L1667.7 624.5 L1665.5 623.7 L1663.2 622.9 L1660.9 622.2 L1658.4 621.6 L1655.9 621.0 L1653.3 620.4 L1650.6 619.9 L1647.8 619.5 L1644.9 619.0 L1641.8 618.7 L1638.5 618.4 L1635.1 618.1 L1631.4 617.9 L1627.4 617.7 L1622.8 617.6 L1617.4 617.5 L1608.3 617.5 L1327.0 617.5 L1327.0 825.0 L1608.3 825.0 L1617.4 825.0ZM2312.9 770.0 L2214.0 1000.0 L1944.0 1000.0 L2374.0 0.0 L2574.0 0.0 L3004.0 1000.0 L2734.0 1000.0 L2474.0 395.3 L2386.0 600.0 L2510.0 600.0 L2583.1 770.0Z";

// Header mark (option D, picked by Nana on Dec 8): the full ink glow #161512 on its own, no wordmark. The wordmark stays
// in the footer. glow-full is 945x490px; the visible glow (alpha > 0.08) spans x 147..770 and y 142..445, and the image
// edges are fully transparent, so nothing is clipped. The wrapper is the visible glow's width; the image is placed so the
// visible glow starts at the content left margin, and shifted so the visible glow is centred in the header.
export function AbaLogo({ className, night = false, mark = false }: { className?: string; night?: boolean; mark?: boolean }) {
  // Dark menu overlay: her light-on-dark glow on its own, no tile. It is her original light map as a transparent image,
  // so her dark field continues into the overlay with no visible square.
  if (mark && night) {
    return (
      <span className={`logo logo--mark ${className ?? ""}`} aria-hidden="true">
        <img className="logo__glow" src="/brand/aba-glow-light-full.png" alt="" width={945} height={490} />
      </span>
    );
  }
  if (mark) {
    return (
      <span className={`logo logo--mark logo--tile ${className ?? ""}`} aria-hidden="true">
        <img
          className="logo__tile"
          src="/brand/aba-header-tile-108.png"
          srcSet="/brand/aba-header-tile-96.png 96w, /brand/aba-header-tile-108.png 108w, /brand/aba-header-tile-324.png 324w"
          sizes="36px"
          alt=""
          width={108}
          height={108}
        />
      </span>
    );
  }
  const m = night ? "/brand/aba-mark-night" : "/brand/aba-mark-paper";
  return (
    <span className={`logo ${className ?? ""}`} aria-hidden="true">
      <img className={`logo__mark ${night ? "logo__mark--night" : "logo__mark--paper"}`} src={night ? `${m}-80.png` : `${m}-136.png`} srcSet={night ? `${m}-80.png 1x, ${m}-160.png 2x` : `${m}-136.png 1x, ${m}-272.png 2x`} alt="" width={40} height={40} />
      <svg className="logo__word" viewBox="0 0 3004.0 1000.0" focusable="false">
        <path d={WORDMARK} fill="currentColor" fillRule="evenodd" />
      </svg>
    </span>
  );
}

// Header tile (glow redo option D, picked by Nana on Dec 8): her original glow image, light glow on its dark field, as a
// small dark rounded-square tile. Cropped from brand-input/aba-glow-final.png (1024px) at x 212..812, y 364..964, so the
// luminous crest fills about 80% of the tile width while keeping her composition (dark field above, the body fading below).
// In the dark menu overlay the cropped tile would show a faint square (the crop's side edges carry her halo, about 30..39,
// and its bottom about 15, against the overlay's 19), so the overlay keeps her light-on-dark glow without a tile.
