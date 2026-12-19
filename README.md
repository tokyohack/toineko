# toineko

ヤマト運輸の送り状番号（12桁）から追跡ページのURLを作るページです。

https://tokyohack.github.io/toineko/

## id の作り方

n を送り状番号の数値として

```
q  = (2 * (n % 7)) % 7 + 1
r  = floor(n / 100000) - 9625
id = (q * 10000000 + r) を16進数にしたもの
```

URL は `https://toi.kuronekoyamato.co.jp/cgi-bin/tneko?type=1&no01=<n>&id=<id>` です。

## 9625 について

Web Archive に残っていたURLの no01 と id から出した数字です。

例: https://web.archive.org/web/20250801070245/https://toi.kuronekoyamato.co.jp/cgi-bin/tneko?type=1&no01=335062473620&id=0000CB9147

```
335062473620 / 100000 = 3350624
0xCB9147 = 13340999 → 13340999 - 10000000 = 3340999
3350624 - 3340999 = 9625
```

## テスト

```sh
node test.mjs
```
