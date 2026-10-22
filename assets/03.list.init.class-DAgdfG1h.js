var e=`// include を書いて，initializer_list を使えるようにしよう．
#include <vector>

class myclass {
    std::vector<int> data_;

  public:
    // myclass のコンストラクタを initializer_list を利用して記述しよう．
};

int main() {
    myclass v = {3, 1, 4};
    return 0;
}`;export{e as default};