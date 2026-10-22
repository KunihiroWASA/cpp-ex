var e=`#include <iostream>
#include <memory>
#include <utility>

int main() {
    std::unique_ptr<int> x = std::make_unique<int>(42);
    // 空なら1，空でなければ0を出力する．
    std::cout << (x == nullptr) << std::endl;

    // コピーを試すときは，次の行の // を外し，
    // std::move を使う行をコメントアウトする．
    // std::unique_ptr<int> y = x;
    std::unique_ptr<int> y = std::move(x);

    std::cout << (x == nullptr) << std::endl;
    std::cout << *y << std::endl;
    // x は空になっているので，*x としてはいけない．
    return 0;
}
`;export{e as default};