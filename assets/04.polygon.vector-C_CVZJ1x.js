var e=`#include <iostream>
#include <vector>
using namespace std;

class Polygon {
  public:
    int height;
    int width;
    virtual ~Polygon() = default;
    void set_hw(int h, int w) {
        height = h;
        width = w;
    }
    virtual void show_area() {}
};
// Rectangle：長方形
class Rectangle : public Polygon {
  public:
    void show_area() override {
        cout << height * width << endl;
    }
};
// Isosceles：2等辺三角形
class Isosceles : public Polygon {
  public:
    void show_area() override {
        cout << height * width * 0.5 << endl;
    }
};

int main() {
    Rectangle r;
    r.set_hw(10, 20);
    Isosceles i;
    i.set_hw(10, 20);

    // 基本クラスのポインタで管理
    vector<Polygon*> shapes{&r, &i};

    // 種類を問わず同じ書き方
    // shapes の各要素について show_area() を呼び出そう．
    // 200, 100 の順に出力したい．
    return 0;
}
`;export{e as default};