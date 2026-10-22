var e=`#include <stdio.h>

// 関数 gcd を書こう．

int main(void) {
    int a, b, c;
    printf("2 つの整数を入力：");
    scanf("%d %d", &a, &b);

    c = gcd(a, b);

    printf(" 最大公約数は %d\\n", c);

    return 0;
}`;export{e as default};