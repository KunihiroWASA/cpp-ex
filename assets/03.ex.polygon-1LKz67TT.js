var e=`#include <iostream>
using namespace std;

// Polygon を修正する
class Polygon {
  public:
    int height;
    int width;
    virtual ~Polygon() = default;
    void set_hw(int h, int w) {
        height = h;
        width = w;
    }
    // 処理は何でもよい（ここでは何も出力しない）．
    virtual void show_area() {}
};

// 以下は修正しない．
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

void func(Polygon* p) {
    // 面積を出力
    p->show_area();
}
int main() {
    Rectangle r;
    r.set_hw(10, 20);
    Isosceles i;
    i.set_hw(10, 20);

    func(&r);  // 200 と出力したい
    func(&i);  // 100 と出力したい

    return 0;
}
`;export{e as default};