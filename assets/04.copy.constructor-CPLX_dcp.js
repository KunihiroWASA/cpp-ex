var e=`#include <iostream>
using namespace std;

class intArray {
    int *p;
    int length;

  public:
    intArray(int n) {
        length = n;
        p = new int[n];
    }
    /*
    コピーコンストラクタは，
    クラス名(const クラス名 & obj)
    というコンストラクタ．
    次の場合，与えられた a をコピーする
    */
    intArray(const intArray &a) {
        length = a.length;
        p = new int[a.length];
        for (int i = 0; i < a.length; i++) {
            p[i] = a.p[i];
        }
    }

    // デストラクタ
    ~intArray() {
        delete[] p;
    }
    void init(int m) {
        for (int i = 0; i < length; i++) {
            p[i] = m;
        }
    }
    int get(int i) {
        return p[i];
    }
};

int main() {
    intArray p(5);
    p.init(100);
    intArray q = p;  // コピー初期化（直接初期化なら intArray q(p);）

    cout << q.get(3) << "\\n";
    return 0;
}
`;export{e as default};