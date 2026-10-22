var e=`#include <iostream>
using namespace std;

class Rat {
  private:
    int numerator;
    int denominator;

  public:
    Rat(int i, int j) : numerator{i}, denominator{j} {}

// 演習課題の指示に従って，変換関数を書こう．
};

int main() {
    Rat r(1, 3);

// 変換関数がうまく動作するか，+ 演算子で確かめてみよう．
    return 0;
}
`;export{e as default};