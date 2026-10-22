var e=`#include <iostream>
#include <utility>
using namespace std;

class pos {
    // 整数型の非公開メンバ変数 x, y を宣言
    int x, y;

  public:
    pos() : x(0), y(0){};
    pos(int _x, int _y) : x(_x), y(_y){};

    // 次の関数は変更してはいけない．
    pair<int, int> get_value() {
        return make_pair(x, y);
    }
};


int main() {
  pos p1, p2(10, 20); 

  cout << p1.get_value().first << ", " << p1.get_value().second << endl;
  cout << p2.get_value().first << ", " << p2.get_value().second << endl;

  return 0; 
}
`;export{e as default};